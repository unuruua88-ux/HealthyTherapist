import { AlertCircle, CheckCircle2, Trash2 } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  Language,
  SERVICES,
  UI_COPY,
  UPCOMING_DAYS,
} from '../data/practiceData';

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
  const [savedBookings, setSavedBookings] = useState<BookingRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as BookingRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (prefilledNote) {
      setNotes(prefilledNote);
    }
  }, [prefilledNote]);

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

  const validateAndSubmit = (e: FormEvent) => {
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

    const record: BookingRecord = {
      id: `req-${Date.now()}`,
      serviceId: activeService.id,
      format,
      dayId: activeDay.id,
      timeSlot: selectedTime,
      name: trimmedName,
      contact: trimmedContact,
      notes: notes.trim(),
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
          {/* Left column: Schedule & Format Selector */}
          <div className="lg:col-span-5 space-y-6 bg-white border border-[#DFE3DD] rounded-lg p-6 md:p-7">
            <div>
              <p className="text-xs font-semibold text-[#1A1E1B] mb-2.5">
                {UI_COPY.booking.formatLabel[lang]}
              </p>
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#EFF1EE] rounded-md border border-[#DFE3DD]">
                <button
                  type="button"
                  onClick={() => setFormat('in_person')}
                  className={`py-2 px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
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
                  className={`py-2 px-3 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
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
                      className={`text-left p-3 rounded-md border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4C3E] ${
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
                      className={`py-2.5 px-3 text-sm font-medium rounded-md border transition-colors tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4C3E] ${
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

          {/* Right column: Intake Form or Confirmation */}
          <div className="lg:col-span-7 bg-white border border-[#DFE3DD] rounded-lg p-6 md:p-8">
            {confirmedBooking ? (
              <div className="py-6 space-y-6">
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
                </div>

                <button
                  type="button"
                  onClick={() => setConfirmedBooking(null)}
                  className="px-5 py-2.5 text-sm font-medium text-[#1A1E1B] bg-[#EFF1EE] hover:bg-[#DFE3DD] rounded-md transition-colors cursor-pointer"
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
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F8F6] border border-[#DFE3DD] rounded-md text-[#1A1E1B] focus:outline-none focus:border-[#2C4C3E] focus:ring-1 focus:ring-[#2C4C3E]"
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
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#F7F8F6] border rounded-md text-[#1A1E1B] placeholder:text-[#7D857E] focus:outline-none focus:ring-1 ${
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
                      className={`w-full px-3.5 py-2.5 text-sm bg-[#F7F8F6] border rounded-md text-[#1A1E1B] placeholder:text-[#7D857E] focus:outline-none focus:ring-1 ${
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
                    className="px-6 py-3 text-sm font-medium text-white bg-[#2C4C3E] hover:bg-[#20382E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2C4C3E]"
                  >
                    {UI_COPY.booking.submitBtn[lang]}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
