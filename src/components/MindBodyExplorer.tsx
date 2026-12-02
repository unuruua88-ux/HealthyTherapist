import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import {
  Language,
  MIND_BODY_SIGNALS,
  SERVICES,
  UI_COPY,
} from '../data/practiceData';

interface MindBodyExplorerProps {
  lang: Language;
  onSelectRecommendation: (serviceId: string, note: string) => void;
}

export function MindBodyExplorer({
  lang,
  onSelectRecommendation,
}: MindBodyExplorerProps) {
  const [selectedId, setSelectedId] = useState<string>(MIND_BODY_SIGNALS[0].id);

  const activeSignal =
    MIND_BODY_SIGNALS.find((s) => s.id === selectedId) || MIND_BODY_SIGNALS[0];
  const recommendedService =
    SERVICES.find((srv) => srv.id === activeSignal.recommendedServiceId) ||
    SERVICES[0];

  return (
    <section
      id="mind-body-check"
      className="py-20 md:py-24 border-t border-[#DFE3DD]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[#2C4C3E] mb-3">
            {UI_COPY.explorer.kicker[lang]}
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#1A1E1B] leading-tight [text-wrap:balance]">
            {UI_COPY.explorer.title[lang]}
          </h2>
          <p className="mt-4 text-base text-[#525A53] leading-relaxed">
            {UI_COPY.explorer.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Selector buttons */}
          <div
            role="tablist"
            aria-label={UI_COPY.explorer.title[lang]}
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {MIND_BODY_SIGNALS.map((signal, idx) => {
              const isSelected = signal.id === activeSignal.id;
              return (
                <button
                  key={signal.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(signal.id)}
                  className={`text-left p-5 rounded-lg border transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2C4C3E] ${
                    isSelected
                      ? 'bg-white border-[#2C4C3E] shadow-sm'
                      : 'bg-[#EFF1EE]/70 border-[#DFE3DD] hover:bg-white hover:border-[#B9C2B6]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-xl font-semibold text-[#1A1E1B]">
                      0{idx + 1}. {signal.bodyZone[lang]}
                    </span>
                    {isSelected && (
                      <ArrowRight
                        aria-hidden="true"
                        className="w-4 h-4 text-[#2C4C3E] shrink-0"
                      />
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-[#525A53] leading-relaxed">
                    {signal.sensation[lang]}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Insight display */}
          <div
            role="tabpanel"
            className="lg:col-span-7 bg-white border border-[#DFE3DD] rounded-lg p-7 md:p-9 flex flex-col justify-between"
          >
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#1A1E1B] leading-snug">
                  {activeSignal.bodyZone[lang]}
                </h3>
                <p className="mt-1 text-sm text-[#525A53]">
                  {activeSignal.sensation[lang]}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#DFE3DD]">
                <div>
                  <p className="text-xs font-semibold text-[#2C4C3E] mb-2">
                    {UI_COPY.explorer.psychLabel[lang]}
                  </p>
                  <p className="text-sm text-[#1A1E1B] leading-relaxed">
                    {activeSignal.psychologicalLink[lang]}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#2C4C3E] mb-2">
                    {UI_COPY.explorer.bodyLabel[lang]}
                  </p>
                  <p className="text-sm text-[#1A1E1B] leading-relaxed">
                    {activeSignal.bodyworkApproach[lang]}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DFE3DD] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#525A53]">
                  {UI_COPY.explorer.recommendLabel[lang]}
                </p>
                <p className="text-base font-semibold text-[#1A1E1B] mt-0.5">
                  {recommendedService.title[lang]}
                </p>
                <p className="text-xs text-[#525A53] mt-1">
                  {activeSignal.sessionNote[lang]}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectRecommendation(
                    recommendedService.id,
                    `${activeSignal.bodyZone[lang]} — ${activeSignal.sensation[lang]}`
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2C4C3E] hover:bg-[#20382E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2C4C3E]"
              >
                <span>{UI_COPY.explorer.actionCta[lang]}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
