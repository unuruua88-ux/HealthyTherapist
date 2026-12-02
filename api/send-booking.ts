import { sendBookingEmailWithResend } from '../src/lib/resendEmail.ts';

interface VercelReq {
  method?: string;
  body?: unknown;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    res.status(405).json({
      ok: false,
      configured: true,
      message: 'Зөвхөн POST хүсэлт зөвшөөрөгдөнө.',
    });
    return;
  }

  const result = await sendBookingEmailWithResend(req.body);
  res.status(result.status).json(result);
}
