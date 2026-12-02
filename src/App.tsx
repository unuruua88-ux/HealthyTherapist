import { useEffect, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { MindBodyExplorer } from './components/MindBodyExplorer';
import { Navbar } from './components/Navbar';
import { PractitionerSection } from './components/PractitionerSection';
import { ResilientImage } from './components/ResilientImage';
import { ServicesSection } from './components/ServicesSection';
import {
  Language,
  SERVICES,
  STUDIO_IMAGES,
  UI_COPY,
} from './data/practiceData';

export default function App() {
  const [lang, setLang] = useState<Language>('mn');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SERVICES[0].id
  );
  const [prefilledNote, setPrefilledNote] = useState<string>('');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
      <Navbar lang={lang} onBookClick={scrollToBooking} />

      <main>
        {/* Hero Section */}
        <section className="pt-10 pb-16 md:pt-16 md:pb-20">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <p className="text-xs font-medium tracking-wide text-[#2C4C3E] mb-4">
                    {UI_COPY.hero.regionNote[lang]}
                  </p>
                  <h1 className="font-display text-[clamp(2.25rem,4vw,3.6rem)] font-semibold text-[#1A1E1B] leading-[1.08] tracking-tight [text-wrap:balance]">
                    {UI_COPY.hero.headline[lang]}
                  </h1>
                  <p className="mt-6 text-base md:text-[17px] text-[#525A53] leading-relaxed max-w-xl">
                    {UI_COPY.hero.lead[lang]}
                  </p>
                </div>

                <div className="mt-8 pt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={scrollToBooking}
                    className="px-6 py-3.5 text-sm font-medium text-white bg-[#2C4C3E] hover:bg-[#20382E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2C4C3E]"
                  >
                    {UI_COPY.hero.primaryCta[lang]}
                  </button>
                  <a
                    href="#services"
                    className="px-5 py-3.5 text-sm font-medium text-[#1A1E1B] border border-[#DFE3DD] bg-white hover:bg-[#EFF1EE] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4C3E]"
                  >
                    {UI_COPY.hero.secondaryCta[lang]}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[320px] rounded-lg overflow-hidden border border-[#DFE3DD] bg-[#EFF1EE]">
                  <ResilientImage
                    src={STUDIO_IMAGES.hero}
                    alt={UI_COPY.hero.imageAlt[lang]}
                    fallbackTitle={UI_COPY.brandWordmark[lang]}
                    className="w-full h-full object-cover object-right"
                  />
                </div>
              </div>
            </div>

            {/* 4-column Practice Rhythm Strip below Hero Split */}
            <div className="mt-12 pt-8 border-t border-[#DFE3DD] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {UI_COPY.heroMetrics.map((metric) => (
                <div key={metric.value.mn} className="space-y-1.5">
                  <p className="font-display text-2xl font-semibold text-[#1A1E1B] tabular-nums">
                    {metric.value[lang]}
                  </p>
                  <p className="text-sm text-[#525A53] leading-relaxed">
                    {metric.label[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Methodology Section */}
        <section
          id="methodology"
          className="py-20 md:py-24 border-t border-[#DFE3DD] bg-white"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium tracking-wide text-[#2C4C3E] mb-3">
                  {UI_COPY.methodology.kicker[lang]}
                </p>
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#1A1E1B] leading-tight [text-wrap:balance]">
                  {UI_COPY.methodology.title[lang]}
                </h2>
                <p className="mt-5 text-base text-[#525A53] leading-relaxed">
                  {UI_COPY.methodology.intro[lang]}
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
                {UI_COPY.methodology.pillars.map((pillar) => (
                  <div
                    key={pillar.index}
                    className="bg-[#F7F8F6] border border-[#DFE3DD] rounded-lg p-6 md:p-7 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-display text-2xl font-semibold text-[#2C4C3E] tabular-nums">
                        {pillar.index}
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-[#1A1E1B] leading-snug">
                        {pillar.title[lang]}
                      </h3>
                      <p className="mt-3 text-sm md:text-[15px] text-[#525A53] leading-relaxed">
                        {pillar.body[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Mind-Body Explorer */}
        <MindBodyExplorer
          lang={lang}
          onSelectRecommendation={handleSelectRecommendation}
        />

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
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#DFE3DD] bg-[#F7F8F6] py-12">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-display text-xl font-semibold text-[#1A1E1B]">
              {UI_COPY.brandWordmark[lang]}
            </p>
            <p className="text-xs text-[#525A53]">
              {UI_COPY.footer.locationLine[lang]}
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
              <a href="#methodology" className="hover:text-[#1A1E1B] whitespace-nowrap">
                {UI_COPY.nav.approach[lang]}
              </a>
              <a href="#mind-body-check" className="hover:text-[#1A1E1B] whitespace-nowrap">
                {UI_COPY.nav.selfCheck[lang]}
              </a>
              <a href="#services" className="hover:text-[#1A1E1B] whitespace-nowrap">
                {UI_COPY.nav.services[lang]}
              </a>
              <a href="#practitioner" className="hover:text-[#1A1E1B] whitespace-nowrap">
                {UI_COPY.nav.practitioner[lang]}
              </a>
            </nav>

            <div className="flex items-center gap-2">
              <span className="text-xs text-[#525A53]">
                {UI_COPY.footer.languageLabel[lang]}
              </span>
              <div className="inline-flex p-0.5 bg-[#EFF1EE] border border-[#DFE3DD] rounded-md">
                <button
                  type="button"
                  onClick={() => setLang('mn')}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    lang === 'mn'
                      ? 'bg-white text-[#1A1E1B] shadow-xs'
                      : 'text-[#525A53] hover:text-[#1A1E1B]'
                  }`}
                >
                  Монгол
                </button>
                <button
                  type="button"
                  onClick={() => setLang('ja')}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    lang === 'ja'
                      ? 'bg-white text-[#1A1E1B] shadow-xs'
                      : 'text-[#525A53] hover:text-[#1A1E1B]'
                  }`}
                >
                  日本語
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
