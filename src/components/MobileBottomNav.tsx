import { Calendar, HeartHandshake, Home, Sparkles } from 'lucide-react';
import { Language } from '../data/practiceData';

interface MobileBottomNavProps {
  lang: Language;
  activeSection: 'top' | 'mind-body-check' | 'services' | 'booking';
  onNavigate: (id: 'top' | 'mind-body-check' | 'services' | 'booking') => void;
}

export function MobileBottomNav({
  lang,
  activeSection,
  onNavigate,
}: MobileBottomNavProps) {
  const items: Array<{
    id: 'top' | 'mind-body-check' | 'services' | 'booking';
    label: string;
    icon: typeof Home;
  }> = [
    {
      id: 'top',
      label: lang === 'mn' ? 'Нүүр' : 'ホーム',
      icon: Home,
    },
    {
      id: 'mind-body-check',
      label: lang === 'mn' ? 'Сорил' : 'チェック',
      icon: Sparkles,
    },
    {
      id: 'services',
      label: lang === 'mn' ? 'Үйлчилгээ' : 'メニュー',
      icon: HeartHandshake,
    },
    {
      id: 'booking',
      label: lang === 'mn' ? 'Захиалга' : '予約',
      icon: Calendar,
    },
  ];

  return (
    <nav
      aria-label={lang === 'mn' ? 'Гар утасны үндсэн цэс' : 'モバイルナビゲーション'}
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F7F8F6]/95 backdrop-blur-md border-t border-[#DFE3DD] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-4 h-12">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center min-h-[44px] text-[11px] font-medium transition-colors cursor-pointer ${
                active
                  ? 'text-[#2C4C3E] font-semibold'
                  : 'text-[#525A53] hover:text-[#1A1E1B]'
              }`}
            >
              <Icon
                className={`w-5 h-5 ${active ? 'stroke-[2.25]' : 'stroke-[1.75]'}`}
              />
              <span className="mt-0.5 leading-none whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
