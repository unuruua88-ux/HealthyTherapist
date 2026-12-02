import { User } from 'firebase/auth';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  LogOut,
  Mail,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  Language,
  PRACTITIONER_CONTACT,
  SERVICES,
  UI_COPY,
  UPCOMING_DAYS,
} from '../data/practiceData';
import {
  buildGoogleCalendarTemplateUrl,
  CalendarEventSummary,
  CreateCalendarBookingInput,
  createBookingCalendarEvent,
  getAccessToken,
  googleSignIn,
  initAuth,
  listUpcomingCalendarEvents,
  logout,
} from '../lib/googleCalendar';

export interface BookingRecord {
  id: string;
  serviceId: string;
  format: 'in_person' | 'online';
  dayId: string;
  timeSlot: string;
  name: string;
  contact: string;
  notes: string;
  createdAt: string;
  calendarEventLink?: string;
}

interface BookingSectionProps {
  lang: Language;
  selectedServiceId: string;
  onChangeServiceId: (id: string) => void;
  prefilledNote: string;
}

const STORAGE_KEY = 'unur_mind_body_bookings_v1';

export function BookingSection({
  lang,
  selectedServiceId,
  onChangeServiceId,
  prefilledNote,
}: BookingSectionProps) {
  const [format, setFormat] = useState<'in_person' | 'online'>('in_person');
  const [selectedDayId, setSelectedDayId] = useState<string>(
    UPCOMING_DAYS[0].id
  );
  const [selectedTime, setSelectedTime] = useState<string>(
    UPCOMING_DAYS[0].slots[0]
  );
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [notes, setNotes] = useState(prefilledNote);
  const [errors, setErrors] = useState<{
    name?: string;
    contact?: string;
    slot?: string;
  }>({});
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingRecord | null>(null);
  const [copiedBank, setCopiedBank] = useState(false);

  // Google Calendar auth & event state
  const [needsAuth, setNeedsAuth] = useState(true);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEventSummary[]>(
    []
  );
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [calendarError, setCalendarError] = useState<string | null>(null);
  const [pendingCalendarPayload, setPendingCalendarPayload] =
    useState<CreateCalendarBookingInput | null>(null);
  const [isSyncingEvent, setIsSyncingEvent] = useState(false);

  // Resend email notification state
  const [bookingEmailStatus, setBookingEmailStatus] = useState<{
    state: 'idle' | 'sending' | 'sent' | 'error';
    message?: string;
  }>({ state: 'idle' });
  const [testEmailStatus, setTestEmailStatus] = useState<{
    state: 'idle' | 'sending' | 'sent' | 'error';
    message?: string;
  }>({ state: 'idle' });

  const [savedBookings, setSavedBookings] = useState<BookingRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as BookingRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        setAuthUser(user);
        setNeedsAuth(false);
        void fetchEvents(token);
      },
      () => {
        setAuthUser(null);
        setNeedsAuth(true);
        setCalendarEvents([]);
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (prefilledNote) {
      setNotes(prefilledNote);
    }
  }, [prefilledNote]);

  const fetchEvents = async (tokenOverride?: string) => {
    const token = tokenOverride || (await getAccessToken());
    if (!token) {
      setNeedsAuth(true);
      return;
    }
    setLoadingEvents(true);
    setCalendarError(null);
    try {
      const items = await listUpcomingCalendarEvents(token);
      setCalendarEvents(items);
    } catch (err) {
      setCalendarError(
        err instanceof Error
          ? err.message
          : 'Google Calendar уншихад алдаа гарлаа.'
      );
    } finally {
      setLoadingEvents(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoggingIn(true);
    setCalendarError(null);
    try {
      const result = await googleSignIn();
      setAuthUser(result.user);
      setNeedsAuth(false);
      await fetchEvents(result.accessToken);
    } catch (err) {
      setCalendarError(
        err instanceof Error
          ? err.message
          : 'Google бүртгэлээр нэвтрэхэд алдаа гарлаа.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleLogout = async () => {
    await logout();
    setAuthUser(null);
    setNeedsAuth(true);
    setCalendarEvents([]);
  };

  const activeDay =
    UPCOMING_DAYS.find((d) => d.id === selectedDayId) || UPCOMING_DAYS[0];
  const activeService =
    SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  const handleDaySelect = (dayId: string) => {
    setSelectedDayId(dayId);
    const dayObj = UPCOMING_DAYS.find((d) => d.id === dayId);
    if (dayObj && !dayObj.slots.includes(selectedTime)) {
      setSelectedTime(dayObj.slots[0]);
    }
  };

  const handleCopyBank = async () => {
    try {
      await navigator.clipboard.writeText(PRACTITIONER_CONTACT.bankAccount);
      setCopiedBank(true);
      setTimeout(() => setCopiedBank(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const buildPayloadForRecord = (
    record: BookingRecord
  ): CreateCalendarBookingInput => {
    const srv = SERVICES.find((s) => s.id === record.serviceId) || SERVICES[0];
    const dayObj =
      UPCOMING_DAYS.find((d) => d.id === record.dayId) || UPCOMING_DAYS[0];
    const formatText =
      record.format === 'in_person'
        ? UI_COPY.booking.formatInPerson[lang]
        : UI_COPY.booking.formatOnline[lang];

    const descriptionLines = [
      `Үйлчилгээ: ${srv.title[lang]} (${srv.durationMinutes} мин · ¥${srv.priceJpy.toLocaleString('en-US')})`,
      `Хэлбэр: ${formatText}`,
      `Үйлчлүүлэгч: ${record.name}`,
      `Холбоо барих: ${record.contact}`,
      record.notes ? `Тэмдэглэл: ${record.notes}` : '',
      '',
      '--- Төлбөр ба Холбоо барих ---',
      `Дансны дугаар: ${PRACTITIONER_CONTACT.bankAccount}`,
      `Утас: ${PRACTITIONER_CONTACT.phone}`,
      `Имэйл: ${PRACTITIONER_CONTACT.email}`,
      `Facebook: ${PRACTITIONER_CONTACT.facebookPageUrl}`,
    ]
      .filter(Boolean)
      .join('\n');

    return {
      summary: `Өнөр · Бие Сэтгэл — ${srv.title[lang]} (${record.name})`,
      isoDate: dayObj.isoDate,
      startTime: record.timeSlot,
      durationMinutes: srv.durationMinutes,
      location:
        record.format === 'in_person'
          ? 'Япон улс · Өнөржаргал урлан'
          : 'Онлайн видео уулзалт',
      description: descriptionLines,
      attendeeEmails: [PRACTITIONER_CONTACT.email, record.contact],
    };
  };

  const confirmCalendarSync = async () => {
    if (!pendingCalendarPayload) return;
    const token = await getAccessToken();
    if (!token) {
      setNeedsAuth(true);
      setPendingCalendarPayload(null);
      return;
    }

    setIsSyncingEvent(true);
    setCalendarError(null);
    try {
      const created = await createBookingCalendarEvent(
        token,
        pendingCalendarPayload
      );
      if (confirmedBooking) {
        const updatedRecord = {
          ...confirmedBooking,
          calendarEventLink: created.htmlLink,
        };
        setConfirmedBooking(updatedRecord);
        const updatedList = savedBookings.map((item) =>
          item.id === updatedRecord.id ? updatedRecord : item
        );
        setSavedBookings(updatedList);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
        } catch {
          // Ignore storage issues
        }
      }
      setPendingCalendarPayload(null);
      await fetchEvents(token);
    } catch (err) {
      setCalendarError(
        err instanceof Error
          ? err.message
          : 'Google Calendar-т бүртгэхэд алдаа гарлаа.'
      );
    } finally {
      setIsSyncingEvent(false);
    }
  };

  const handleSendTestEmail = async () => {
    setTestEmailStatus({ state: 'sending' });
    try {
      const response = await fetch('/api/send-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'test' }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
      };
      if (response.ok && data.ok) {
        setTestEmailStatus({
          state: 'sent',
          message:
            data.message ||
            `${PRACTITIONER_CONTACT.email} хаяг руу тестийн имэйл илгээгдлээ.`,
        });
      } else {
        setTestEmailStatus({
          state: 'error',
          message:
            data.message ||
            'Тест имэйл илгээхэд алдаа гарлаа. RESEND_API_KEY тохируулсан эсэхээ шалгана уу.',
        });
      }
    } catch {
      setTestEmailStatus({
        state: 'error',
        message: 'Сервертэй холбогдож чадсангүй.',
      });
    }
  };

  const validateAndSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; contact?: string; slot?: string } = {};

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (!trimmedName) {
      nextErrors.name = UI_COPY.booking.errors.nameRequired[lang];
    }

    if (!trimmedContact) {
      nextErrors.contact = UI_COPY.booking.errors.contactRequired[lang];
    } else {
      const isEmail = trimmedContact.includes('@');
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
      if (isEmail && !emailValid) {
        nextErrors.contact = UI_COPY.booking.errors.contactInvalid[lang];
      } else if (!isEmail && trimmedContact.length < 4) {
        nextErrors.contact = UI_COPY.booking.errors.contactInvalid[lang];
      }
    }

    if (!selectedTime) {
      nextErrors.slot = UI_COPY.booking.errors.slotRequired[lang];
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const trimmedNotes = notes.trim();
    const record: BookingRecord = {
      id: `req-${Date.now()}`,
      serviceId: activeService.id,
      format,
      dayId: activeDay.id,
      timeSlot: selectedTime,
      name: trimmedName,
      contact: trimmedContact,
      notes: trimmedNotes,
      createdAt: new Date().toISOString(),
    };

    const updated = [record, ...savedBookings].slice(0, 5);
    setSavedBookings(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues
    }
    setConfirmedBooking(record);
    setName('');
    setContact('');
    setNotes('');

    setBookingEmailStatus({ state: 'sending' });
    try {
      const response = await fetch('/api/send-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'booking',
          name: trimmedName,
          contact: trimmedContact,
          serviceTitle: activeService.title[lang],
          durationMinutes: activeService.durationMinutes,
          priceJpy: activeService.priceJpy,
          dateLabel: activeDay.dateLabel[lang],
          timeSlot: selectedTime,
          formatLabel:
            format === 'in_person'
              ? UI_COPY.booking.formatInPerson[lang]
              : UI_COPY.booking.formatOnline[lang],
          notes: trimmedNotes,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
      };
      if (response.ok && data.ok) {
        setBookingEmailStatus({
          state: 'sent',
          message:
            data.message ||
            `${PRACTITIONER_CONTACT.email} хаяг руу мэдэгдэл илгээгдлээ.`,
        });
      } else {
        setBookingEmailStatus({
          state: 'error',
          message:
            data.message ||
            'Имэйл мэдэгдэл илгээгдсэнгүй. Та дээрх утас эсвэл Google Calendar-аар баталгаажуулж болно.',
        });
      }
    } catch {
      setBookingEmailStatus({
        state: 'error',
        message: 'Имэйл сервертэй холбогдож чадсангүй.',
      });
    }
  };

  const clearHistory = () => {
    setSavedBookings([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage issues
    }
  };

  return (
    <section
      id="booking"
      className="py-20 md:py-24 border-t border-[#DFE3DD] bg-[#EFF1EE]/50"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[#2C4C3E] mb-3">
            {UI_COPY.booking.kicker[lang]}
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#1A1E1B] leading-tight [text-wrap:balance]">
            {UI_COPY.booking.title[lang]}
          </h2>
          <p className="mt-4 text-base text-[#525A53] leading-relaxed">
            {UI_COPY.booking.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: Schedule, Payment Bank Account & Google Calendar */}
          <div className="lg:col-span-5 space-y-6 bg-white border border-[#DFE3DD] rounded-lg p-6 md:p-7">
            <div>
              <p className="text-xs font-semibold text-[#1A1E1B] mb-2.5">
                {UI_COPY.booking.formatLabel[lang]}
              </p>
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#EFF1EE] rounded-md border border-[#DFE3DD]">
                <button
                  type="button"
                  onClick={() => setFormat('in_person')}
                  className={`min-h-[44px] py-2 px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    format === 'in_person'
                      ? 'bg-white text-[#1A1E1B] shadow-xs'
                      : 'text-[#525A53] hover:text-[#1A1E1B]'
                  }`}
                >
                  {UI_COPY.booking.formatInPerson[lang]}
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('online')}
                  className={`min-h-[44px] py-2 px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    format === 'online'
                      ? 'bg-white text-[#1A1E1B] shadow-xs'
                      : 'text-[#525A53] hover:text-[#1A1E1B]'
                  }`}
                >
                  {UI_COPY.booking.formatOnline[lang]}
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#1A1E1B] mb-2.5">
                {UI_COPY.booking.dayLabel[lang]}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {UPCOMING_DAYS.map((day) => {
                  const active = day.id === selectedDayId;
                  return (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => handleDaySelect(day.id)}
                      className={`min-h-[52px] text-left p-3 rounded-md border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4C3E] ${
                        active
                          ? 'border-[#2C4C3E] bg-[#2C4C3E]/5 text-[#1A1E1B]'
                          : 'border-[#DFE3DD] bg-white text-[#525A53] hover:border-[#B9C2B6]'
                      }`}
                    >
                      <span className="block text-sm font-semibold text-[#1A1E1B] tabular-nums">
                        {day.dateLabel[lang]}
                      </span>
                      <span className="block text-xs text-[#525A53] mt-0.5">
                        {day.weekdayLabel[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#1A1E1B] mb-2.5">
                {UI_COPY.booking.timeLabel[lang]}
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                {activeDay.slots.map((slot) => {
                  const active = slot === selectedTime;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setSelectedTime(slot);
                        setErrors((prev) => ({ ...prev, slot: undefined }));
                      }}
                      className={`min-h-[44px] py-2.5 px-3 text-sm font-medium rounded-md border transition-colors tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4C3E] ${
                        active
                          ? 'bg-[#2C4C3E] text-white border-[#2C4C3E]'
                          : 'bg-white text-[#1A1E1B] border-[#DFE3DD] hover:border-[#2C4C3E]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
              {errors.slot && (
                <p className="mt-2 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.slot}</span>
                </p>
              )}
            </div>

            {/* Bank Account & Direct Contact Details */}
            <div className="pt-5 border-t border-[#DFE3DD] space-y-3">
              <p className="text-xs font-semibold text-[#2C4C3E]">
                {lang === 'mn'
                  ? 'Төлбөрийн данс ба Шууд холбогдох'
                  : 'お振込口座・直接のご連絡先'}
              </p>
              <div className="flex items-center justify-between gap-3 py-2 border-b border-[#DFE3DD]/70">
                <div>
                  <span className="block text-xs text-[#525A53]">
                    {lang === 'mn' ? 'Дансны дугаар' : '口座番号'}
                  </span>
                  <span className="text-base font-semibold text-[#1A1E1B] tabular-nums">
                    {PRACTITIONER_CONTACT.bankAccount}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyBank}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1A1E1B] bg-[#EFF1EE] hover:bg-[#DFE3DD] rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedBank ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2C4C3E]" />
                      <span>{lang === 'mn' ? 'Хуулагдлаа' : 'コピー済み'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{lang === 'mn' ? 'Хуулах' : 'コピー'}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-1.5 text-xs text-[#525A53]">
                <p>
                  <span className="font-medium text-[#1A1E1B]">
                    {lang === 'mn' ? 'Утас: ' : '電話：'}
                  </span>
                  <a
                    href={`tel:${PRACTITIONER_CONTACT.phone}`}
                    className="hover:text-[#2C4C3E] underline-offset-2 hover:underline tabular-nums"
                  >
                    {PRACTITIONER_CONTACT.phone}
                  </a>
                </p>
                <p>
                  <span className="font-medium text-[#1A1E1B]">
                    {lang === 'mn' ? 'Имэйл: ' : 'メール：'}
                  </span>
                  <a
                    href={`mailto:${PRACTITIONER_CONTACT.email}`}
                    className="hover:text-[#2C4C3E] underline-offset-2 hover:underline"
                  >
                    {PRACTITIONER_CONTACT.email}
                  </a>
                </p>
                <p>
                  <span className="font-medium text-[#1A1E1B]">
                    Facebook:{' '}
                  </span>
                  <a
                    href={PRACTITIONER_CONTACT.facebookPageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#2C4C3E] hover:underline"
                  >
                    <span>{PRACTITIONER_CONTACT.facebookPageLabel}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </p>
              </div>

              <div className="pt-3 border-t border-[#DFE3DD]/70 space-y-2">
                <button
                  type="button"
                  onClick={() => void handleSendTestEmail()}
                  disabled={testEmailStatus.state === 'sending'}
                  className="inline-flex items-center justify-center gap-2 w-full min-h-[40px] px-3.5 py-2 text-xs font-medium text-[#1A1E1B] bg-[#EFF1EE] hover:bg-[#DFE3DD] rounded-md transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Mail className="w-3.5 h-3.5 text-[#2C4C3E]" />
                  <span>
                    {testEmailStatus.state === 'sending'
                      ? lang === 'mn'
                        ? 'Тест мэйл илгээж байна...'
                        : 'テストメール送信中...'
                      : lang === 'mn'
                      ? 'Resend тест мэйл илгээх'
                      : 'Resendテストメールを送信'}
                  </span>
                </button>
                {testEmailStatus.state === 'sent' && (
                  <p className="text-xs text-[#2C4C3E] flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{testEmailStatus.message}</span>
                  </p>
                )}
                {testEmailStatus.state === 'error' && (
                  <p className="text-xs text-[#9E2A2B] flex items-start gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{testEmailStatus.message}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Google Calendar Auth & Upcoming Sync */}
            <div className="pt-5 border-t border-[#DFE3DD] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#1A1E1B] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#2C4C3E]" />
                  <span>Google Calendar</span>
                </p>
                {!needsAuth && authUser && (
                  <button
                    type="button"
                    onClick={handleGoogleLogout}
                    className="inline-flex items-center gap-1 text-xs text-[#525A53] hover:text-[#1A1E1B] cursor-pointer"
                  >
                    <LogOut className="w-3 h-3" />
                    <span>{lang === 'mn' ? 'Гарах' : 'ログアウト'}</span>
                  </button>
                )}
              </div>

              {needsAuth ? (
                <div className="space-y-2.5">
                  <p className="text-xs text-[#525A53] leading-relaxed">
                    {lang === 'mn'
                      ? 'Google Calendar-аа холбосноор хуваарь шалгах болон захиалсан цагаа календарьтаа шууд бүртгэх боломжтой.'
                      : 'Googleカレンダーと連携すると、予定の確認や予約の直接登録ができます。'}
                  </p>
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    disabled={isLoggingIn}
                    className="inline-flex items-center justify-center gap-3 w-full min-h-[44px] px-4 py-2 text-sm font-medium text-[#1f1f1f] bg-white border border-[#747775] rounded-md hover:bg-[#f8f9fa] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 48 48"
                      aria-hidden="true"
                      className="shrink-0"
                    >
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                      />
                    </svg>
                    <span>
                      {isLoggingIn
                        ? lang === 'mn'
                          ? 'Холбож байна...'
                          : '接続中...'
                        : 'Sign in with Google'}
                    </span>
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#2C4C3E]">
                    <span className="truncate font-medium">
                      {authUser?.email || 'Google Calendar'}
                    </span>
                    <button
                      type="button"
                      onClick={() => void fetchEvents()}
                      disabled={loadingEvents}
                      className="inline-flex items-center gap-1 text-[#525A53] hover:text-[#1A1E1B] shrink-0 cursor-pointer"
                    >
                      <RefreshCw
                        className={`w-3.5 h-3.5 ${
                          loadingEvents ? 'animate-spin' : ''
                        }`}
                      />
                      <span>{lang === 'mn' ? 'Шинэчлэх' : '更新'}</span>
                    </button>
                  </div>

                  {calendarEvents.length > 0 ? (
                    <ul className="space-y-1.5 text-xs text-[#525A53]">
                      {calendarEvents.map((ev) => (
                        <li
                          key={ev.id}
                          className="py-1.5 border-b border-[#DFE3DD]/60 last:border-none"
                        >
                          <span className="block font-medium text-[#1A1E1B] truncate">
                            {ev.summary}
                          </span>
                          <span className="tabular-nums">
                            {ev.start ? ev.start.slice(0, 16).replace('T', ' ') : ''}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-[#525A53]">
                      {loadingEvents
                        ? lang === 'mn'
                          ? 'Хуваарь ачаалж байна...'
                          : '予定を読み込み中...'
                        : lang === 'mn'
                        ? 'Ойрын хугацаанд бүртгэгдсэн цаг алга.'
                        : '直近の予定はありません。'}
                    </p>
                  )}
                </div>
              )}

              {calendarError && (
                <p className="text-xs text-[#9E2A2B] flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{calendarError}</span>
                </p>
              )}
            </div>

            {savedBookings.length > 0 && (
              <div className="pt-5 border-t border-[#DFE3DD]">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-semibold text-[#1A1E1B]">
                    {UI_COPY.booking.savedRequestsTitle[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={clearHistory}
                    className="inline-flex items-center gap-1 text-xs text-[#525A53] hover:text-[#1A1E1B] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{UI_COPY.booking.clearHistoryBtn[lang]}</span>
                  </button>
                </div>
                <ul className="space-y-2">
                  {savedBookings.map((item) => {
                    const srv = SERVICES.find((s) => s.id === item.serviceId);
                    const dayObj = UPCOMING_DAYS.find(
                      (d) => d.id === item.dayId
                    );
                    return (
                      <li
                        key={item.id}
                        className="text-xs text-[#525A53] py-2 border-b border-[#DFE3DD]/70 last:border-none"
                      >
                        <span className="font-medium text-[#1A1E1B] block">
                          {srv?.title[lang]}
                        </span>
                        <span className="tabular-nums">
                          {dayObj?.dateLabel[lang]} · {item.timeSlot} JST ·{' '}
                          {item.format === 'in_person'
                            ? UI_COPY.booking.formatInPerson[lang]
                            : UI_COPY.booking.formatOnline[lang]}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          {/* Right column: Intake Form or Confirmation with Bank Account + Calendar Sync */}
          <div className="lg:col-span-7 bg-white border border-[#DFE3DD] rounded-lg p-6 md:p-8">
            {confirmedBooking ? (
              <div className="py-4 space-y-6">
                <div className="flex items-start gap-3 text-[#2C4C3E]">
                  <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#1A1E1B]">
                      {UI_COPY.booking.confirmedHeading[lang]}
                    </h3>
                    <p className="mt-2 text-sm text-[#525A53] leading-relaxed">
                      {UI_COPY.booking.confirmedBody[lang]}
                    </p>
                  </div>
                </div>

                <div className="border-t border-b border-[#DFE3DD] py-5 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#525A53]">
                      {UI_COPY.booking.nameField[lang]}
                    </span>
                    <span className="font-medium text-[#1A1E1B]">
                      {confirmedBooking.name}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#525A53]">
                      {UI_COPY.booking.serviceField[lang]}
                    </span>
                    <span className="font-medium text-[#1A1E1B] text-right">
                      {
                        SERVICES.find((s) => s.id === confirmedBooking.serviceId)
                          ?.title[lang]
                      }
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#525A53]">
                      {UI_COPY.booking.timeLabel[lang]}
                    </span>
                    <span className="font-medium text-[#1A1E1B] tabular-nums">
                      {
                        UPCOMING_DAYS.find(
                          (d) => d.id === confirmedBooking.dayId
                        )?.dateLabel[lang]
                      }{' '}
                      · {confirmedBooking.timeSlot} JST
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-4 pt-2 border-t border-[#DFE3DD]/70">
                    <span className="text-[#525A53]">
                      {lang === 'mn' ? 'Төлбөрийн данс' : 'お振込口座番号'}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#1A1E1B] tabular-nums">
                        {PRACTITIONER_CONTACT.bankAccount}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyBank}
                        className="text-xs px-2.5 py-1 bg-[#EFF1EE] hover:bg-[#DFE3DD] rounded text-[#1A1E1B] cursor-pointer"
                      >
                        {copiedBank
                          ? lang === 'mn'
                            ? 'Хуулагдлаа'
                            : '済み'
                          : lang === 'mn'
                          ? 'Хуулах'
                          : 'コピー'}
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#525A53]">
                      {lang === 'mn' ? 'Утас · Имэйл' : '電話・メール'}
                    </span>
                    <span className="text-[#1A1E1B] text-right tabular-nums">
                      {PRACTITIONER_CONTACT.phone} · {PRACTITIONER_CONTACT.email}
                    </span>
                  </div>
                </div>

                {bookingEmailStatus.state !== 'idle' && (
                  <div
                    className={`p-3 rounded-md border text-xs flex items-start gap-2 ${
                      bookingEmailStatus.state === 'sent'
                        ? 'bg-[#2C4C3E]/5 border-[#2C4C3E]/30 text-[#2C4C3E]'
                        : bookingEmailStatus.state === 'error'
                        ? 'bg-[#9E2A2B]/5 border-[#9E2A2B]/30 text-[#9E2A2B]'
                        : 'bg-[#F7F8F6] border-[#DFE3DD] text-[#525A53]'
                    }`}
                  >
                    {bookingEmailStatus.state === 'sent' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : bookingEmailStatus.state === 'error' ? (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <Mail className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>
                      {bookingEmailStatus.state === 'sending'
                        ? lang === 'mn'
                          ? 'Имэйл мэдэгдэл илгээж байна...'
                          : 'メール通知を送信中...'
                        : bookingEmailStatus.message}
                    </span>
                  </div>
                )}

                {/* Google Calendar Sync Options */}
                <div className="space-y-3">
                  {confirmedBooking.calendarEventLink ? (
                    <a
                      href={confirmedBooking.calendarEventLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#2C4C3E] hover:bg-[#20382E] rounded-md transition-colors"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>
                        {lang === 'mn'
                          ? 'Google Calendar дээр харах'
                          : 'Googleカレンダーで確認'}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <div className="flex flex-wrap items-center gap-3">
                      {!needsAuth ? (
                        <button
                          type="button"
                          onClick={() =>
                            setPendingCalendarPayload(
                              buildPayloadForRecord(confirmedBooking)
                            )
                          }
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#2C4C3E] hover:bg-[#20382E] rounded-md transition-colors cursor-pointer"
                        >
                          <Calendar className="w-4 h-4" />
                          <span>
                            {lang === 'mn'
                              ? 'Google Calendar-т шууд бүртгэх'
                              : 'Googleカレンダーに直接登録'}
                          </span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleGoogleLogin}
                          disabled={isLoggingIn}
                          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#2C4C3E] hover:bg-[#20382E] rounded-md transition-colors cursor-pointer"
                        >
                          <Calendar className="w-4 h-4" />
                          <span>
                            {lang === 'mn'
                              ? 'Google-ээр нэвтэрч календарьт бүртгэх'
                              : 'Googleログインしてカレンダー登録'}
                          </span>
                        </button>
                      )}

                      <a
                        href={buildGoogleCalendarTemplateUrl(
                          buildPayloadForRecord(confirmedBooking)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#1A1E1B] bg-[#EFF1EE] hover:bg-[#DFE3DD] rounded-md transition-colors"
                      >
                        <span>
                          {lang === 'mn'
                            ? 'Google Calendar линкээр нэмэх'
                            : 'Googleカレンダーで開く'}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setConfirmedBooking(null)}
                  className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-[#1A1E1B] border border-[#DFE3DD] hover:bg-[#EFF1EE] rounded-md transition-colors cursor-pointer"
                >
                  {UI_COPY.booking.newRequestBtn[lang]}
                </button>
              </div>
            ) : (
              <form onSubmit={validateAndSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-semibold text-[#1A1E1B] mb-2"
                  >
                    {UI_COPY.booking.serviceField[lang]}
                  </label>
                  <select
                    id="booking-service"
                    value={activeService.id}
                    onChange={(e) => onChangeServiceId(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F7F8F6] border border-[#DFE3DD] rounded-md text-[#1A1E1B] focus:outline-none focus:border-[#2C4C3E] focus:ring-1 focus:ring-[#2C4C3E]"
                  >
                    {SERVICES.map((srv) => (
                      <option key={srv.id} value={srv.id}>
                        {srv.title[lang]} ({srv.durationMinutes}{' '}
                        {lang === 'mn' ? 'мин' : '分'} · ¥
                        {srv.priceJpy.toLocaleString('en-US')})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold text-[#1A1E1B] mb-2"
                    >
                      {UI_COPY.booking.nameField[lang]}
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder={UI_COPY.booking.namePlaceholder[lang]}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F7F8F6] border rounded-md text-[#1A1E1B] placeholder:text-[#7D857E] focus:outline-none focus:ring-1 ${
                        errors.name
                          ? 'border-[#9E2A2B] focus:border-[#9E2A2B] focus:ring-[#9E2A2B]'
                          : 'border-[#DFE3DD] focus:border-[#2C4C3E] focus:ring-[#2C4C3E]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-contact"
                      className="block text-xs font-semibold text-[#1A1E1B] mb-2"
                    >
                      {UI_COPY.booking.contactField[lang]}
                    </label>
                    <input
                      id="booking-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact) {
                          setErrors((prev) => ({
                            ...prev,
                            contact: undefined,
                          }));
                        }
                      }}
                      placeholder={UI_COPY.booking.contactPlaceholder[lang]}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#F7F8F6] border rounded-md text-[#1A1E1B] placeholder:text-[#7D857E] focus:outline-none focus:ring-1 ${
                        errors.contact
                          ? 'border-[#9E2A2B] focus:border-[#9E2A2B] focus:ring-[#9E2A2B]'
                          : 'border-[#DFE3DD] focus:border-[#2C4C3E] focus:ring-[#2C4C3E]'
                      }`}
                    />
                    {errors.contact && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.contact}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold text-[#1A1E1B] mb-2"
                  >
                    {UI_COPY.booking.notesField[lang]}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={UI_COPY.booking.notesPlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F8F6] border border-[#DFE3DD] rounded-md text-[#1A1E1B] placeholder:text-[#7D857E] focus:outline-none focus:border-[#2C4C3E] focus:ring-1 focus:ring-[#2C4C3E] resize-y"
                  />
                </div>

                {/* Bank account reminder inside intake form */}
                <div className="p-3.5 bg-[#F7F8F6] border border-[#DFE3DD] rounded-md text-xs text-[#525A53] flex flex-wrap items-center justify-between gap-2">
                  <span>
                    {lang === 'mn'
                      ? 'Төлбөр шилжүүлэх данс:'
                      : 'お振込先口座：'}{' '}
                    <strong className="text-[#1A1E1B] tabular-nums">
                      {PRACTITIONER_CONTACT.bankAccount}
                    </strong>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyBank}
                    className="text-[#2C4C3E] font-medium hover:underline cursor-pointer"
                  >
                    {copiedBank
                      ? lang === 'mn'
                        ? 'Хуулагдлаа'
                        : 'コピー済み'
                      : lang === 'mn'
                      ? 'Данс хуулах'
                      : '口座番号をコピー'}
                  </button>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#DFE3DD]">
                  <div className="text-xs text-[#525A53] tabular-nums">
                    <span className="font-semibold text-[#1A1E1B]">
                      {activeDay.dateLabel[lang]} · {selectedTime} JST
                    </span>
                    <span className="block mt-0.5">
                      {format === 'in_person'
                        ? UI_COPY.booking.formatInPerson[lang]
                        : UI_COPY.booking.formatOnline[lang]}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="min-h-[48px] px-6 py-3 text-sm font-medium text-white bg-[#2C4C3E] hover:bg-[#20382E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2C4C3E]"
                  >
                    {UI_COPY.booking.submitBtn[lang]}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Explicit Confirmation Modal Before Creating Google Calendar Event */}
      {pendingCalendarPayload && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="calendar-confirm-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
        >
          <div className="w-full sm:max-w-lg bg-white border border-[#DFE3DD] rounded-t-2xl sm:rounded-lg p-6 shadow-xl">
            <h3
              id="calendar-confirm-title"
              className="font-display text-2xl font-semibold text-[#1A1E1B]"
            >
              {lang === 'mn'
                ? 'Google Calendar дээр үйл явдал үүсгэх үү?'
                : 'Googleカレンダーに予定を登録しますか？'}
            </h3>
            <p className="mt-2 text-sm text-[#525A53] leading-relaxed">
              {lang === 'mn'
                ? 'Дараах мэдээллийг таны Google Calendar дээр нэмж, оролцогч руу урилга илгээнэ:'
                : '以下の内容でGoogleカレンダーに新しい予定を作成します：'}
            </p>

            <div className="mt-4 p-4 bg-[#F7F8F6] border border-[#DFE3DD] rounded-md text-xs text-[#1A1E1B] space-y-1.5 whitespace-pre-line">
              <p className="font-semibold text-sm">
                {pendingCalendarPayload.summary}
              </p>
              <p className="text-[#525A53] tabular-nums">
                {pendingCalendarPayload.isoDate} ·{' '}
                {pendingCalendarPayload.startTime} JST (
                {pendingCalendarPayload.durationMinutes}{' '}
                {lang === 'mn' ? 'мин' : '分'})
              </p>
              <p className="text-[#525A53] pt-2 border-t border-[#DFE3DD]">
                {pendingCalendarPayload.description}
              </p>
            </div>

            <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
              <button
                type="button"
                onClick={() => setPendingCalendarPayload(null)}
                disabled={isSyncingEvent}
                className="min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#1A1E1B] bg-[#EFF1EE] hover:bg-[#DFE3DD] rounded-md cursor-pointer"
              >
                {lang === 'mn' ? 'Цуцлах' : 'キャンセル'}
              </button>
              <button
                type="button"
                onClick={() => void confirmCalendarSync()}
                disabled={isSyncingEvent}
                className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#2C4C3E] hover:bg-[#20382E] rounded-md cursor-pointer disabled:opacity-60"
              >
                {isSyncingEvent
                  ? lang === 'mn'
                    ? 'Бүртгэж байна...'
                    : '登録中...'
                  : lang === 'mn'
                  ? 'Баталгаажуулж нэмэх'
                  : '確認して登録する'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
