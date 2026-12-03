import { ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { MindBodyExplorer } from './components/MindBodyExplorer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Navbar } from './components/Navbar';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PractitionerSection } from './components/PractitionerSection';
import { ServicesSection } from './components/ServicesSection';
import { SplashScreen } from './components/SplashScreen';
import {
  Language,
  PRACTITIONER_CONTACT,
  SERVICES,
  UI_COPY,
} from './data/practiceData';

export default function App() {
  const [lang, setLang] = useState<Language>('mn');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SERVICES[0].id
  );
  const [prefilledNote, setPrefilledNote] = useState<string>('');
  const [activeMobileSection, setActiveMobileSection] = useState<
    'top' | 'mind-body-check' | 'services' | 'booking'
  >('top');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const scrollToSection = (
    id: 'top' | 'mind-body-check' | 'services' | 'booking'
  ) => {
    setActiveMobileSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToBooking = () => scrollToSection('booking');

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    scrollToBooking();
  };

  const handleSelectRecommendation = (serviceId: string, note: string) => {
    setSelectedServiceId(serviceId);
    setPrefilledNote(note);
    scrollToBooking();
  };

  return (
    <div id="top" className="min-h-screen bg-[#F7F8F6] text-[#1A1E1B]">
      <SplashScreen lang={lang} />
      <Navbar
        lang={lang}
        onLanguageChange={setLang}
        onBookClick={scrollToBooking}
      />

      <main>
        {/* Hero Section */}
        <section className="pt-12 pb-14 md:pt-20 md:pb-24">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex flex-col items-center">
                <div>
                  <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                    <p className="text-xs font-medium tracking-wide text-[#2C4C3E]">
                      {lang === 'mn' ? '\u042f\u043f\u043e\u043d \u00b7 \u0411\u0438\u0435\u0447\u043b\u044d\u043d \u0431\u043e\u043b\u043e\u043d \u043e\u043d\u043b\u0430\u0439\u043d\u0430\u0430\u0440' : UI_COPY.hero.regionNote[lang]}
                    </p>
                  </div>
                  <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold text-[#1A1E1B] leading-[1.08] tracking-tight [text-wrap:balance]">
                    {lang === 'mn' ? '\u0421\u044d\u0442\u0433\u044d\u043b\u044d\u044d \u044f\u0440\u0438\u043b\u0446\u0430\u0436, \u0431\u0438\u0435\u044d \u0430\u043c\u0440\u0430\u0430\u0445 \u0446\u0430\u0433' : UI_COPY.hero.headline[lang]}
                  </h1>
                  <p className="mt-5 text-base md:text-lg text-[#525A53] leading-relaxed max-w-2xl mx-auto">
                    {lang === 'mn' ? '\u042f\u043f\u043e\u043d\u0434 \u0431\u0438\u0435\u0447\u043b\u044d\u043d \u044d\u0441\u0432\u044d\u043b \u043e\u043d\u043b\u0430\u0439\u043d\u0430\u0430\u0440 \u0437\u04e9\u0432\u043b\u04e9\u0433\u04e9\u04e9, \u0431\u0438\u0435\u0438\u0439\u043d \u0437\u0430\u0441\u0430\u043b \u0430\u0432\u0430\u0430\u0440\u0430\u0439. \u04e8\u04e9\u0440\u0442 \u0442\u043e\u0445\u0438\u0440\u043e\u0445 \u04af\u0439\u043b\u0447\u0438\u043b\u0433\u044d\u044d\u0433 \u0441\u043e\u043d\u0433\u043e\u043e\u0434 \u0446\u0430\u0433 \u0445\u04af\u0441\u044d\u0445\u044d\u0434 \u043b \u0431\u043e\u043b\u043d\u043e.' : UI_COPY.hero.lead[lang]}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap justify-center items-center gap-3">
                  <button
                    type="button"
                    onClick={scrollToBooking}
                    className="min-h-[48px] px-6 py-3.5 text-sm font-medium text-white bg-[#2C4C3E] hover:bg-[#20382E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2C4C3E]"
                  >
                    {lang === 'mn' ? '\u0426\u0430\u0433 \u0445\u04af\u0441\u044d\u0445' : UI_COPY.hero.primaryCta[lang]}
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Services & Packages */}
        <ServicesSection
          lang={lang}
          selectedServiceId={selectedServiceId}
          onSelectService={handleSelectService}
        />

        {/* Practitioner Story & Client Outcomes */}
        <PractitionerSection lang={lang} />

        {/* Appointment Booking Studio */}
        <BookingSection
          lang={lang}
          selectedServiceId={selectedServiceId}
          onChangeServiceId={setSelectedServiceId}
          prefilledNote={prefilledNote}
        />
        {/* Interactive Mind-Body Explorer */}
        <MindBodyExplorer
          lang={lang}
          onSelectRecommendation={handleSelectRecommendation}
        />

      </main>

      {/* Quiet Footer (extra bottom padding on mobile for MobileBottomNav clearance) */}
      <footer className="border-t border-[#DFE3DD] bg-[#F7F8F6] pt-12 pb-24 md:pb-12">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <img
                src="/pwa-192x192.png"
                alt={UI_COPY.brandWordmark[lang]}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-lg object-cover border border-[#DFE3DD] shrink-0"
              />
              <div>
                <p className="font-display text-xl font-semibold text-[#1A1E1B]">
                  {UI_COPY.brandWordmark[lang]}
                </p>
                <p className="text-xs text-[#525A53]">
                  {UI_COPY.footer.locationLine[lang]}
                </p>
              </div>
            </div>
            <p className="text-xs text-[#525A53] flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
              <span>
                {lang === 'mn'
                  ? 'Монгол данс: '
                  : lang === 'ja'
                  ? 'モンゴル口座：'
                  : 'MN Account: '}
                {PRACTITIONER_CONTACT.mongolianAccount}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {lang === 'mn'
                  ? 'Япон данс: '
                  : lang === 'ja'
                  ? '日本口座：'
                  : 'JP Account: '}
                {PRACTITIONER_CONTACT.japanAccountNumber} ({PRACTITIONER_CONTACT.japanBankName[lang]})
              </span>
              <span aria-hidden="true">·</span>
              <a
                href={`tel:${PRACTITIONER_CONTACT.phoneHref}`}
                className="hover:text-[#1A1E1B]"
              >
                {PRACTITIONER_CONTACT.phone}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${PRACTITIONER_CONTACT.email}`}
                className="hover:text-[#1A1E1B]"
              >
                {PRACTITIONER_CONTACT.email}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PRACTITIONER_CONTACT.facebookPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#2C4C3E] hover:underline"
              >
                <span>{PRACTITIONER_CONTACT.facebookPageLabel}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </p>
            <p className="text-xs text-[#525A53] tabular-nums">
              {PRACTITIONER_CONTACT.workingHours.days[lang]} ·{' '}
              {PRACTITIONER_CONTACT.workingHours.summer[lang]} ·{' '}
              {PRACTITIONER_CONTACT.workingHours.autumn[lang]}
            </p>
            <p className="text-xs text-[#525A53]">
              {UI_COPY.footer.copyright[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#525A53]"
            >
              <a
                href="#mind-body-check"
                className="hover:text-[#1A1E1B] whitespace-nowrap"
              >
                {UI_COPY.nav.selfCheck[lang]}
              </a>
              <a
                href="#services"
                className="hover:text-[#1A1E1B] whitespace-nowrap"
              >
                {UI_COPY.nav.services[lang]}
              </a>
              <a
                href="#practitioner"
                className="hover:text-[#1A1E1B] whitespace-nowrap"
              >
                {UI_COPY.nav.practitioner[lang]}
              </a>
            </nav>

          </div>
        </div>
      </footer>

      <MobileBottomNav
        lang={lang}
        activeSection={activeMobileSection}
        onNavigate={scrollToSection}
      />
      <OfflineIndicator lang={lang} />
    </div>
  );
}
