import { ArrowLeft, Edit3 } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onPrimaryCta: () => void;
}

export function HeroSection({ onPrimaryCta }: HeroSectionProps) {
  const { content, isEditMode, openEditorFor } = useSiteContent();
  const { hero, kpis } = content;

  return (
    <section
      id="top"
      className={`bg-[#F8FAFB] pt-10 pb-0 lg:pt-14 relative ${
        isEditMode ? 'ring-1 ring-inset ring-dashed ring-[var(--brand-accent)]/40' : ''
      }`}
    >
      {isEditMode && (
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 mb-4 flex justify-end">
          <button
            type="button"
            onClick={() => openEditorFor('hero')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#0C1F2E] text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>تعديل الواجهة والأرقام</span>
          </button>
        </div>
      )}

      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-12 lg:pb-16">
          {/* Editorial Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[var(--brand-accent)] mb-4">
              <span>{hero.kickerRegion}</span>
              <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
              <span className="text-slate-600">{hero.kickerTag}</span>
            </p>

            <h1 className="font-display font-bold text-[#0C1F2E] text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.2] tracking-tight [text-wrap:balance] mb-6">
              {hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-[1.75] max-w-xl mb-8">
              {hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onPrimaryCta}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-7 py-3 text-sm sm:text-base font-medium text-white bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] focus-visible:ring-offset-2 cursor-pointer"
              >
                <span>{hero.primaryCta}</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#modules"
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-3 text-sm sm:text-base font-medium text-[#0C1F2E] hover:text-[var(--brand-accent)] border border-slate-200 bg-white hover:border-[var(--brand-accent)]/40 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>

          {/* Dominant 16:9 Architectural Visual */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-slate-200/80 bg-white">
              <ResilientImage
                src={hero.imageSrc}
                alt={hero.imageAlt}
                fallbackTitle={content.brand.fullName}
                className="w-full h-full lg:h-full object-cover aspect-[16/10] lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-width KPI strip below hero split */}
      <div className="border-t border-b border-slate-200/80 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x lg:divide-x-reverse divide-slate-200/80">
            {kpis.map((kpi, index) => (
              <div
                key={`${kpi.label}-${index}`}
                className={`py-6 sm:py-7 ${
                  index % 2 === 0 ? 'pl-4 lg:px-6' : 'pr-4 lg:px-6'
                } first:pr-0 lg:first:pr-0 lg:last:pl-0`}
              >
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#0C1F2E] tabular-nums tracking-tight mb-1" dir="ltr">
                  <span className="inline-block text-right">{kpi.value}</span>
                </div>
                <div className="text-sm font-semibold text-[var(--brand-accent)] mb-0.5">
                  {kpi.label}
                </div>
                <div className="text-xs text-slate-500">
                  {kpi.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
