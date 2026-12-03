import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import {
  Language,
  SERVICES,
  ServiceCategory,
  UI_COPY,
} from '../data/practiceData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  lang: Language;
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
}

export function ServicesSection({
  lang,
  selectedServiceId,
  onSelectService,
}: ServicesSectionProps) {
  const [filter, setFilter] = useState<ServiceCategory>('all');

  const visibleServices =
    filter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === filter);

  return (
    <section id="services" className="py-20 md:py-24 border-t border-[#DFE3DD]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#2C4C3E] mb-3">
              {UI_COPY.servicesSection.kicker[lang]}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#1A1E1B] leading-tight [text-wrap:balance]">
              {UI_COPY.servicesSection.title[lang]}
            </h2>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="group"
            aria-label={UI_COPY.servicesSection.kicker[lang]}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFF1EE] border border-[#DFE3DD] rounded-lg self-start lg:self-auto"
          >
            {UI_COPY.servicesSection.filters.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4C3E] ${
                    active
                      ? 'bg-white text-[#1A1E1B] shadow-xs'
                      : 'text-[#525A53] hover:text-[#1A1E1B]'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {visibleServices.map((service) => {
            const isChosen = selectedServiceId === service.id;
            const spanTwo = filter === 'all' && service.featured;

            return (
              <article
                key={service.id}
                className={`bg-white border rounded-lg overflow-hidden transition-colors duration-150 flex flex-col ${
                  spanTwo ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
                } ${
                  isChosen
                    ? 'border-[#2C4C3E] ring-1 ring-[#2C4C3E]'
                    : 'border-[#DFE3DD]'
                }`}
              >
                {service.image && (
                  <div
                    className={`${
                      spanTwo
                        ? 'lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:h-full'
                        : 'aspect-[4/3]'
                    } bg-[#EFF1EE] overflow-hidden`}
                  >
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt?.[lang] || service.title[lang]}
                      fallbackTitle={service.title[lang]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div
                  className={`${
                    spanTwo
                      ? service.image
                        ? 'lg:col-span-7'
                        : 'lg:col-span-12'
                      : ''
                  } p-6 md:p-8 flex flex-col justify-between gap-6 flex-1`}
                >
                  <div>
                    {/* Unboxed typographic metadata with subtle middot separators */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#525A53] mb-3 tabular-nums">
                      <span className="font-medium text-[#2C4C3E]">
                        {service.indexLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {service.durationMinutes}{' '}
                        {lang === 'mn' ? 'мин' : lang === 'ja' ? '分' : 'min'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.formatLabel[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#1A1E1B]">
                        ¥{service.priceJpy.toLocaleString('en-US')}
                      </span>
                      {service.mntPriceLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#2C4C3E]">
                            {service.mntPriceLabel[lang]}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#1A1E1B] leading-snug">
                      {service.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[#2C4C3E]">
                      {service.subtitle[lang]}
                    </p>
                    <p className="mt-4 text-sm md:text-[15px] text-[#525A53] leading-relaxed">
                      {service.description[lang]}
                    </p>

                    <ul className="mt-5 pt-5 border-t border-[#DFE3DD] space-y-2">
                      {service.outcomes[lang].map((item) => (
                        <li
                          key={item}
                          className="text-sm text-[#1A1E1B] leading-relaxed flex items-baseline gap-2.5"
                        >
                          <span
                            aria-hidden="true"
                            className="text-xs text-[#2C4C3E] shrink-0"
                          >
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-4">
                    <div>
                      <span className="font-display text-2xl font-semibold text-[#1A1E1B] tabular-nums block">
                        ¥{service.priceJpy.toLocaleString('en-US')}
                      </span>
                      {service.mntPriceLabel && (
                        <span className="block text-xs font-medium text-[#2C4C3E] mt-0.5 tabular-nums">
                          {service.mntPriceLabel[lang]}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium rounded-md bg-[#2C4C3E] hover:bg-[#20382E] text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2C4C3E]"
                    >
                      <span>{UI_COPY.servicesSection.selectCta[lang]}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
