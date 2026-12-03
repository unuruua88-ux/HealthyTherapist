import { ExternalLink, Mail, Phone } from 'lucide-react';
import {
  CLIENT_OUTCOMES,
  Language,
  PRACTITIONER_CONTACT,
  STUDIO_IMAGES,
  UI_COPY,
} from '../data/practiceData';
import { ResilientImage } from './ResilientImage';

interface PractitionerSectionProps {
  lang: Language;
}

export function PractitionerSection({ lang }: PractitionerSectionProps) {
  return (
    <section
      id="practitioner"
      className="py-20 md:py-24 border-t border-[#DFE3DD]"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* 2-Column Stretched Practitioner Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] lg:aspect-auto lg:h-full rounded-lg overflow-hidden border border-[#DFE3DD] bg-[#EFF1EE]">
              <ResilientImage
                src={STUDIO_IMAGES.portrait}
                alt={UI_COPY.practitionerSection.portraitAlt[lang]}
                fallbackTitle={UI_COPY.practitionerSection.name[lang]}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#2C4C3E] mb-3">
                {UI_COPY.practitionerSection.kicker[lang]}
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#1A1E1B] leading-tight">
                {UI_COPY.practitionerSection.name[lang]}
              </h2>
              <p className="mt-2 text-sm text-[#525A53]">
                {UI_COPY.practitionerSection.role[lang]}
              </p>

              <div className="mt-7 space-y-4 text-base text-[#1A1E1B] leading-relaxed">
                {UI_COPY.practitionerSection.bioParagraphs[lang].map(
                  (paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  )
                )}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DFE3DD] space-y-6">
              <ul className="space-y-2.5">
                {UI_COPY.practitionerSection.credentials[lang].map((cred) => (
                  <li
                    key={cred}
                    className="text-sm text-[#525A53] flex items-baseline gap-3"
                  >
                    <span
                      aria-hidden="true"
                      className="text-xs text-[#2C4C3E] font-semibold"
                    >
                      —
                    </span>
                    <span>{cred}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-5 border-t border-[#DFE3DD] space-y-2 text-xs text-[#525A53]">
                <p className="font-semibold text-[#1A1E1B]">
                  {PRACTITIONER_CONTACT.workingHours.title[lang]} ·{' '}
                  <span className="text-[#2C4C3E]">
                    {PRACTITIONER_CONTACT.workingHours.days[lang]}
                  </span>
                </p>
                <p className="tabular-nums">
                  {PRACTITIONER_CONTACT.workingHours.summer[lang]}
                </p>
                <p className="tabular-nums">
                  {PRACTITIONER_CONTACT.workingHours.autumn[lang]}
                </p>
              </div>

              <div className="pt-5 border-t border-[#DFE3DD] flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                <a
                  href={`tel:${PRACTITIONER_CONTACT.phoneHref}`}
                  className="inline-flex items-center gap-2 text-[#1A1E1B] hover:text-[#2C4C3E] min-h-[44px] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#2C4C3E] shrink-0" />
                  <span>{PRACTITIONER_CONTACT.phone}</span>
                </a>
                <a
                  href={`mailto:${PRACTITIONER_CONTACT.email}`}
                  className="inline-flex items-center gap-2 text-[#1A1E1B] hover:text-[#2C4C3E] min-h-[44px]"
                >
                  <Mail className="w-4 h-4 text-[#2C4C3E] shrink-0" />
                  <span>{PRACTITIONER_CONTACT.email}</span>
                </a>
                <a
                  href={PRACTITIONER_CONTACT.facebookPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#2C4C3E] font-medium hover:underline min-h-[44px]"
                >
                  <span>{PRACTITIONER_CONTACT.facebookPageLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Diploma in Glass Cabinet & International QR Verification */}
        <div className="mt-16 pt-16 border-t border-[#DFE3DD]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full rounded-lg overflow-hidden border border-[#DFE3DD] bg-[#EFF1EE]">
                <ResilientImage
                  src={STUDIO_IMAGES.diploma}
                  alt={UI_COPY.practitionerSection.certification.diplomaAlt[lang]}
                  fallbackTitle={UI_COPY.practitionerSection.certification.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#DFE3DD] rounded-lg p-6 md:p-7 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#2C4C3E] mb-2.5">
                  {UI_COPY.practitionerSection.certification.kicker[lang]}
                </p>
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#1A1E1B] leading-snug">
                  {UI_COPY.practitionerSection.certification.title[lang]}
                </h3>
                <p className="mt-4 text-sm text-[#525A53] leading-relaxed">
                  {UI_COPY.practitionerSection.certification.description[lang]}
                </p>
              </div>

              <div className="pt-5 border-t border-[#DFE3DD] flex items-center gap-4">
                <img
                  src={STUDIO_IMAGES.qrCode}
                  alt={UI_COPY.practitionerSection.certification.qrAlt[lang]}
                  referrerPolicy="no-referrer"
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-md border border-[#DFE3DD] bg-white p-1.5 object-contain shrink-0"
                />
                <div className="space-y-1.5 min-w-0">
                  <p className="text-sm font-semibold text-[#1A1E1B]">
                    {UI_COPY.practitionerSection.certification.qrCaptionTitle[lang]}
                  </p>
                  <p className="text-xs text-[#525A53] leading-relaxed tabular-nums">
                    {UI_COPY.practitionerSection.certification.qrDetails[lang]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Adjacent Client Outcome Stories */}
        <div className="mt-20 pt-16 border-t border-[#DFE3DD]">
          <div className="max-w-2xl mb-10">
            <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#1A1E1B]">
              {UI_COPY.practitionerSection.proofTitle[lang]}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENT_OUTCOMES.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#DFE3DD] rounded-lg p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold text-base text-[#1A1E1B]">
                      {item.name[lang]}
                    </p>
                    <p className="text-xs text-[#525A53] mt-0.5">
                      {item.context[lang]}
                    </p>
                    <p className="text-xs text-[#2C4C3E] mt-1 font-medium">
                      {item.serviceUsed[lang]}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[#DFE3DD] text-sm leading-relaxed">
                    <p className="text-[#525A53]">
                      <span className="font-semibold text-[#1A1E1B]">
                        {lang === 'mn'
                          ? 'Өмнө: '
                          : lang === 'ja'
                          ? '変化前：'
                          : 'Before: '}
                      </span>
                      {item.beforeState[lang]}
                    </p>
                    <p className="text-[#525A53]">
                      <span className="font-semibold text-[#1A1E1B]">
                        {lang === 'mn'
                          ? 'Явц: '
                          : lang === 'ja'
                          ? '過程：'
                          : 'Process: '}
                      </span>
                      {item.changeProcess[lang]}
                    </p>
                    <p className="text-[#1A1E1B]">
                      <span className="font-semibold text-[#2C4C3E]">
                        {lang === 'mn'
                          ? 'Үр дүн: '
                          : lang === 'ja'
                          ? '結果：'
                          : 'Outcome: '}
                      </span>
                      {item.outcomeResult[lang]}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
