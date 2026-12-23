export type EmailRequestType = 'booking' | 'test';
export type EmailLang = 'mn' | 'ja' | 'en';

export interface BookingEmailPayload {
  type: EmailRequestType;
  lang?: EmailLang;
  name?: string;
  contact?: string;
  serviceTitle?: string;
  durationMinutes?: number;
  priceJpy?: number;
  dateLabel?: string;
  timeSlot?: string;
  formatLabel?: string;
  notes?: string;
}

export interface SendEmailResult {
  ok: boolean;
  status: number;
  configured: boolean;
  id?: string;
  message: string;
}

const PRACTITIONER_RECIPIENT = 'unuruu.a88@gmail.com';
const MONGOLIAN_BANK_ACCOUNT = 'MN60 0005 00 5561237264';
const JAPAN_BANK_ACCOUNT =
  '11360-15681401 (ゆうちょ銀行 · 名前：ウヌルジャルガル　アマガランバヤル)';
const PRACTITIONER_PHONE = '+81 80-5784-8886';
const FACEBOOK_PAGE =
  'https://www.facebook.com/search/top?q=healthy%20and%20happy%20life';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function pickMsg(lang: EmailLang, map: Record<EmailLang, string>): string {
  return map[lang] || map.mn;
}

export async function sendBookingEmailWithResend(
  rawBody: unknown
): Promise<SendEmailResult> {
  const rawLang =
    rawBody && typeof rawBody === 'object'
      ? (rawBody as Record<string, unknown>).lang
      : undefined;
  const lang: EmailLang =
    rawLang === 'ja' || rawLang === 'en' ? rawLang : 'mn';

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return {
      ok: false,
      status: 503,
      configured: false,
      message: pickMsg(lang, {
        mn: 'RESEND_API_KEY тохируулагдаагүй байна. Settings -> Secrets (эсвэл Vercel Environment Variables) хэсэгт RESEND_API_KEY нэмнэ үү.',
        ja: 'RESEND_API_KEY が未設定です。環境変数に RESEND_API_KEY を設定してください。',
        en: 'RESEND_API_KEY is not configured yet. Please add RESEND_API_KEY to your environment variables.',
      }),
    };
  }

  if (!rawBody || typeof rawBody !== 'object') {
    return {
      ok: false,
      status: 400,
      configured: true,
      message: pickMsg(lang, {
        mn: 'Хүсэлтийн мэдээлэл буруу байна.',
        ja: 'リクエスト内容が正しくありません。',
        en: 'Invalid request payload.',
      }),
    };
  }

  const body = rawBody as Record<string, unknown>;
  const reqType: EmailRequestType = body.type === 'test' ? 'test' : 'booking';

  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    'Өнөр · Бие Сэтгэл <onboarding@resend.dev>';

  let subject = '';
  let html = '';
  let text = '';

  if (reqType === 'test') {
    subject = 'Тест имэйл — Өнөр · Бие Сэтгэлийн Орон Зай';
    html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1A1E1B; max-width: 560px; line-height: 1.6;">
        <h2 style="color: #2C4C3E; margin-bottom: 12px;">Resend имэйл холболт амжилттай ажиллаж байна</h2>
        <p>Сайн байна уу, Өнөржаргал аа. Энэ бол таны сайтаас илгээсэн тестийн имэйл юм.</p>
        <p style="margin-top: 16px; padding: 12px; background: #F7F8F6; border: 1px solid #DFE3DD; border-radius: 6px;">
          <strong>Бүртгэлтэй мэдээлэл:</strong><br/>
          Монгол данс: ${MONGOLIAN_BANK_ACCOUNT}<br/>
          Япон данс: ${JAPAN_BANK_ACCOUNT}<br/>
          Утас: ${PRACTITIONER_PHONE}<br/>
          Имэйл: ${PRACTITIONER_RECIPIENT}<br/>
          Facebook: ${FACEBOOK_PAGE}
        </p>
      </div>
    `;
    text = [
      'Resend имэйл холболт амжилттай ажиллаж байна.',
      'Сайн байна уу, Өнөржаргал аа. Энэ бол таны сайтаас илгээсэн тестийн имэйл юм.',
      `Монгол данс: ${MONGOLIAN_BANK_ACCOUNT}`,
      `Япон данс: ${JAPAN_BANK_ACCOUNT}`,
      `Утас: ${PRACTITIONER_PHONE}`,
      `Имэйл: ${PRACTITIONER_RECIPIENT}`,
    ].join('\n');
  } else {
    const name = cleanText(body.name, 120);
    const contact = cleanText(body.contact, 120);
    const serviceTitle = cleanText(body.serviceTitle, 160);
    const dateLabel = cleanText(body.dateLabel, 80);
    const timeSlot = cleanText(body.timeSlot, 40);
    const formatLabel = cleanText(body.formatLabel, 80);
    const mntPriceLabel = cleanText(body.mntPriceLabel, 120);
    const notes = cleanText(body.notes, 1500);
    const durationMinutes =
      typeof body.durationMinutes === 'number' &&
      Number.isFinite(body.durationMinutes)
        ? Math.max(15, Math.min(600, Math.round(body.durationMinutes)))
        : 90;
    const priceJpy =
      typeof body.priceJpy === 'number' && Number.isFinite(body.priceJpy)
        ? Math.max(0, Math.min(1000000, Math.round(body.priceJpy)))
        : 0;

    if (!name || !contact || !serviceTitle || !dateLabel || !timeSlot) {
      return {
        ok: false,
        status: 400,
        configured: true,
        message: pickMsg(lang, {
          mn: 'Захиалгын шаардлагатай талбарууд дутуу байна.',
          ja: '予約に必要な項目が不足しています。',
          en: 'Required booking fields are missing.',
        }),
      };
    }

    const priceDisplay = mntPriceLabel
      ? `¥${priceJpy.toLocaleString('en-US')} / ${mntPriceLabel}`
      : `¥${priceJpy.toLocaleString('en-US')}`;

    subject = `Шинэ цаг захиалга: ${name} (${dateLabel} · ${timeSlot})`;
    html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1A1E1B; max-width: 560px; line-height: 1.6;">
        <h2 style="color: #2C4C3E; margin-bottom: 12px;">Шинэ цаг захиалга ирлээ</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 8px;">
          <tr><td style="padding: 8px 0; color: #525A53;">Үйлчлүүлэгч:</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 8px 0; color: #525A53;">Холбоо барих:</td><td style="padding: 8px 0;">${escapeHtml(contact)}</td></tr>
          <tr><td style="padding: 8px 0; color: #525A53;">Үйлчилгээ:</td><td style="padding: 8px 0;">${escapeHtml(serviceTitle)} (${durationMinutes} мин · ${escapeHtml(priceDisplay)})</td></tr>
          <tr><td style="padding: 8px 0; color: #525A53;">Өдөр ба цаг:</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(dateLabel)} · ${escapeHtml(timeSlot)} JST</td></tr>
          <tr><td style="padding: 8px 0; color: #525A53;">Хэлбэр:</td><td style="padding: 8px 0;">${escapeHtml(formatLabel || 'Урлан · Биечлэн')}</td></tr>
        </table>
        ${
          notes
            ? `<div style="margin-top: 14px; padding: 12px; background: #F7F8F6; border: 1px solid #DFE3DD; border-radius: 6px;">
                <strong style="display: block; margin-bottom: 4px;">Бие сэтгэлийн тэмдэглэл:</strong>
                <span>${escapeHtml(notes).replace(/\n/g, '<br/>')}</span>
              </div>`
            : ''
        }
        <p style="margin-top: 16px; font-size: 13px; color: #525A53;">
          Монгол данс: ${MONGOLIAN_BANK_ACCOUNT}<br/>
          Япон данс: ${JAPAN_BANK_ACCOUNT}<br/>
          Утас: ${PRACTITIONER_PHONE}
        </p>
      </div>
    `;
    text = [
      'Шинэ цаг захиалга ирлээ',
      `Үйлчлүүлэгч: ${name}`,
      `Холбоо барих: ${contact}`,
      `Үйлчилгээ: ${serviceTitle} (${durationMinutes} мин · ${priceDisplay})`,
      `Өдөр ба цаг: ${dateLabel} · ${timeSlot} JST`,
      `Хэлбэр: ${formatLabel || 'Урлан · Биечлэн'}`,
      notes ? `Тэмдэглэл: ${notes}` : '',
      `Монгол данс: ${MONGOLIAN_BANK_ACCOUNT}`,
      `Япон данс: ${JAPAN_BANK_ACCOUNT}`,
      `Утас: ${PRACTITIONER_PHONE}`,
    ]
      .filter(Boolean)
      .join('\n');
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [PRACTITIONER_RECIPIENT],
        subject,
        html,
        text,
      }),
    });

    const data = (await response.json().catch(() => ({}))) as {
      id?: string;
      message?: string;
    };

    if (!response.ok) {
      return {
        ok: false,
        status: response.status >= 400 ? response.status : 502,
        configured: true,
        message:
          data.message ||
          pickMsg(lang, {
            mn: 'Resend үйлчилгээ рүү имэйл илгээхэд алдаа гарлаа. Түлхүүр болон хаягаа шалгана уу.',
            ja: 'Resend へのメール送信に失敗しました。APIキーと送信元をご確認ください。',
            en: 'Failed to send email via Resend. Please check your API key and sender settings.',
          }),
      };
    }

    return {
      ok: true,
      status: 200,
      configured: true,
      id: data.id,
      message:
        reqType === 'test'
          ? pickMsg(lang, {
              mn: `${PRACTITIONER_RECIPIENT} хаяг руу тестийн имэйл амжилттай илгээгдлээ.`,
              ja: `${PRACTITIONER_RECIPIENT} 宛にテストメールを送信しました。`,
              en: `Test email sent successfully to ${PRACTITIONER_RECIPIENT}.`,
            })
          : pickMsg(lang, {
              mn: `${PRACTITIONER_RECIPIENT} хаяг руу захиалгын мэдэгдэл амжилттай илгээгдлээ.`,
              ja: `${PRACTITIONER_RECIPIENT} 宛に予約通知メールを送信しました。`,
              en: `Booking notification sent successfully to ${PRACTITIONER_RECIPIENT}.`,
            }),
    };
  } catch {
    return {
      ok: false,
      status: 502,
      configured: true,
      message: pickMsg(lang, {
        mn: 'Resend сервертэй холбогдож чадсангүй.',
        ja: 'Resend サーバーに接続できませんでした。',
        en: 'Could not reach the Resend server.',
      }),
    };
  }
}
