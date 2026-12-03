import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Language, UI_COPY } from '../data/practiceData';

interface NavbarProps {
  lang: Language;
  onBookClick: () => void;
}

export function Navbar({ lang, onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#methodology', label: UI_COPY.nav.approach[lang] },
    { href: '#mind-body-check', label: UI_COPY.nav.selfCheck[lang] },
    { href: '#services', label: UI_COPY.nav.services[lang] },
    { href: '#practitioner', label: UI_COPY.nav.practitioner[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F7F8F6]/95 backdrop-blur-sm border-b border-[#DFE3DD]">
      <div className="max-w-[1200px] mx-auto px-6 h-12 md:h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-tight text-[#1A1E1B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4C3E] rounded-sm"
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

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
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
