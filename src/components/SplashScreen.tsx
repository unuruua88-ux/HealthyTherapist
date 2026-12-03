import { useEffect, useState } from 'react';
import { Language, UI_COPY } from '../data/practiceData';

interface SplashScreenProps {
  lang: Language;
}

export function SplashScreen({ lang }: SplashScreenProps) {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setVisible(false), 1650);
    const removeTimer = window.setTimeout(() => setMounted(false), 2000);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-label={UI_COPY.brandWordmark[lang]}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#F7F8F6] transition-opacity duration-300 motion-reduce:transition-none ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <img
          src="/pwa-192x192.png"
          alt=""
          className="h-16 w-16 rounded-2xl border border-[#DFE3DD] shadow-sm"
        />
        <span className="max-w-[300px] text-center font-display text-xl font-semibold leading-tight tracking-tight text-[#1A1E1B]">
          {UI_COPY.brandWordmark[lang]}
        </span>
        <span className="h-1 w-10 overflow-hidden rounded-full bg-[#DFE3DD]">
          <span className="block h-full w-full origin-left animate-pulse rounded-full bg-[#2C4C3E] motion-reduce:animate-none" />
        </span>
      </div>
    </div>
  );
}
