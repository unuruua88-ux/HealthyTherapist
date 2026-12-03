import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Language, UI_COPY } from '../data/practiceData';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onBookClick: () => void;
}

export function Navbar({ lang, onLanguageChange, onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#services', label: UI_COPY.nav.services[lang] },
    { href: '#practitioner', label: UI_COPY.nav.practitioner[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F7F8F6]/95 backdrop-blur-sm border-b border-[#DFE3DD]">
      <div className="max-w-[1200px] mx-auto px-6 h-12 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="max-w-[150px] md:max-w-[250px] font-display text-sm md:text-base font-semibold leading-tight tracking-tight text-[#1A1E1B] whitespace-normal shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4C3E] rounded-sm"
        >
          {UI_COPY.brandWordmark[lang]}
        </a>

        {/* Zone 2: 4 clean single-line text links */}
        <nav
          aria-label={
            lang === 'mn'
              ? 'Үндсэн цэс'
              : lang === 'ja'
              ? 'メインナビゲーション'
              : 'Primary navigation'
          }
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525A53]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#1A1E1B] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4C3E] rounded-sm py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={lang === 'mn' ? '\u0425\u044d\u043b \u0441\u043e\u043d\u0433\u043e\u0445' : lang === 'ja' ? '\u8a00\u8a9e\u3092\u9078\u629e' : 'Choose language'}
            className="inline-flex items-center gap-0.5 p-0.5 bg-[#EFF1EE] border border-[#DFE3DD] rounded-md"
          >
            {([
              { id: 'mn', label: 'MN', name: '\u041c\u043e\u043d\u0433\u043e\u043b \u0445\u044d\u043b' },
              { id: 'ja', label: 'JP', name: '\u65e5\u672c\u8a9e' },
              { id: 'en', label: 'EN', name: 'English' },
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onLanguageChange(item.id)}
                aria-label={item.name}
                aria-pressed={lang === item.id}
                className={`min-h-9 min-w-9 px-2 text-xs font-medium rounded transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4C3E] ${
                  lang === item.id
                    ? 'bg-white text-[#1A1E1B] shadow-xs'
                    : 'text-[#525A53] hover:text-[#1A1E1B]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#2C4C3E] hover:bg-[#20382E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2C4C3E]"
          >
            {UI_COPY.nav.bookCta[lang]}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen
                ? lang === 'mn'
                  ? 'Цэс хаах'
                  : lang === 'ja'
                  ? 'メニューを閉じる'
                  : 'Close menu'
                : lang === 'mn'
                ? 'Цэс нээх'
                : lang === 'ja'
                ? 'メニューを開く'
                : 'Open menu'
            }
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#1A1E1B] border border-[#DFE3DD] rounded-md bg-white hover:bg-[#EFF1EE] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#DFE3DD] bg-[#F7F8F6] px-6 py-4 space-y-3">
          <nav className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-sm font-medium text-[#1A1E1B] border-b border-[#DFE3DD]/60 whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="w-full py-3 px-5 text-sm font-medium text-white bg-[#2C4C3E] hover:bg-[#20382E] rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            {UI_COPY.nav.bookCta[lang]}
          </button>
        </div>
      )}
    </header>
  );
}
