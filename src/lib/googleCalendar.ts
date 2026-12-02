import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

export const SCOPES = ['https://www.googleapis.com/auth/calendar.events'];

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
SCOPES.forEach((scope) => provider.addScope(scope));

let isSigningIn = false;
let cachedAccessToken: string | null = null;

export interface CalendarEventSummary {
  id: string;
  summary: string;
  start: string;
  end: string;
  htmlLink?: string;
}

export interface CreateCalendarBookingInput {
  summary: string;
  isoDate: string;
  startTime: string;
  durationMinutes: number;
  location: string;
  description: string;
  attendeeEmails: string[];
}

export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user && cachedAccessToken) {
      onAuthSuccess?.(user, cachedAccessToken);
    } else if (!isSigningIn) {
      cachedAccessToken = null;
      onAuthFailure?.();
    }
  });
};

export const googleSignIn = async (): Promise<{
  user: User;
  accessToken: string;
}> => {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Google Calendar эрхийн токен авч чадсангүй.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
};

export const getAccessToken = async (): Promise<string | null> => {
  return cachedAccessToken;
};

export const logout = async () => {
  await auth.signOut();
  cachedAccessToken = null;
};

function computeEndIso(
  isoDate: string,
  startTime: string,
  durationMinutes: number
): string {
  const [hoursStr, minutesStr] = startTime.split(':');
  const startTotalMinutes =
    Number(hoursStr) * 60 + Number(minutesStr) + durationMinutes;
  const endHour = Math.floor(startTotalMinutes / 60) % 24;
  const endMinute = startTotalMinutes % 60;
  const hh = String(endHour).padStart(2, '0');
  const mm = String(endMinute).padStart(2, '0');
  return `${isoDate}T${hh}:${mm}:00+09:00`;
}

export async function listUpcomingCalendarEvents(
  accessToken: string
): Promise<CalendarEventSummary[]> {
  const timeMin = new Date().toISOString();
  const url = new URL(
    'https://www.googleapis.com/calendar/v3/calendars/primary/events'
  );
  url.searchParams.set('timeMin', timeMin);
  url.searchParams.set('maxResults', '5');
  url.searchParams.set('singleEvents', 'true');
  url.searchParams.set('orderBy', 'startTime');

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error('Google Calendar-ийн хуваарийг уншиж чадсангүй.');
  }

  const data = (await response.json()) as {
    items?: Array<{
      id: string;
      summary?: string;
      htmlLink?: string;
      start?: { dateTime?: string; date?: string };
      end?: { dateTime?: string; date?: string };
    }>;
  };

  return (data.items || []).map((item) => ({
    id: item.id,
    summary: item.summary || '(Гарчиггүй)',
    start: item.start?.dateTime || item.start?.date || '',
    end: item.end?.dateTime || item.end?.date || '',
    htmlLink: item.htmlLink,
  }));
}

export async function createBookingCalendarEvent(
  accessToken: string,
  input: CreateCalendarBookingInput
): Promise<{ id: string; htmlLink: string }> {
  const startDateTime = `${input.isoDate}T${input.startTime}:00+09:00`;
  const endDateTime = computeEndIso(
    input.isoDate,
    input.startTime,
    input.durationMinutes
  );

  const uniqueAttendees = Array.from(
    new Set(
      input.attendeeEmails
        .map((e) => e.trim())
        .filter((e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))
    )
  ).map((email) => ({ email }));

  const response = await fetch(
    'https://www.googleapis.com/calendar/v3/calendars/primary/events',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        summary: input.summary,
        location: input.location,
        description: input.description,
        start: {
          dateTime: startDateTime,
          timeZone: 'Asia/Tokyo',
        },
        end: {
          dateTime: endDateTime,
          timeZone: 'Asia/Tokyo',
        },
        attendees: uniqueAttendees,
        reminders: {
          useDefault: true,
        },
      }),
    }
  );

  if (!response.ok) {
    throw new Error('Google Calendar дээр цаг бүртгэхэд алдаа гарлаа.');
  }

  const created = (await response.json()) as { id: string; htmlLink: string };
  return created;
}

export function buildGoogleCalendarTemplateUrl(
  input: CreateCalendarBookingInput
): string {
  const startUtc = new Date(`${input.isoDate}T${input.startTime}:00+09:00`);
  const endUtc = new Date(
    startUtc.getTime() + input.durationMinutes * 60 * 1000
  );
  const formatStamp = (d: Date) =>
    d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const url = new URL('https://calendar.google.com/calendar/render');
  url.searchParams.set('action', 'TEMPLATE');
  url.searchParams.set('text', input.summary);
  url.searchParams.set(
    'dates',
    `${formatStamp(startUtc)}/${formatStamp(endUtc)}`
  );
  url.searchParams.set('location', input.location);
  url.searchParams.set('details', input.description);
  url.searchParams.set('ctz', 'Asia/Tokyo');
  return url.toString();
}
