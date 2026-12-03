import { WifiOff } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Language } from '../data/practiceData';

interface OfflineIndicatorProps {
  lang: Language;
}

export function OfflineIndicator({ lang }: OfflineIndicatorProps) {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 md:bottom-4 left-4 z-50 flex items-center gap-2 rounded-md bg-[#1A1E1B] text-white px-3.5 py-2 text-xs font-medium shadow-lg border border-white/15"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>
        {lang === 'mn'
          ? 'Интернэтгүй горим — Хадгалсан мэдээллийг харуулж байна'
          : lang === 'ja'
          ? 'オフラインモード — 保存済みデータを表示中'
          : 'Offline mode — showing cached details'}
      </span>
    </div>
  );
}
