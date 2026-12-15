import { ArrowLeft, Check, Edit3 } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

interface FacilitySectorsSectionProps {
  onSelectSector: (sectorId: string) => void;
}

export function FacilitySectorsSection({ onSelectSector }: FacilitySectorsSectionProps) {
  const { content, isEditMode, openEditorFor } = useSiteContent();
  const { sectorsSection, sectors } = content;

  return (
    <section
      id="sectors"
      className={`py-16 lg:py-24 bg-white border-b border-slate-200/80 ${
        isEditMode ? 'ring-1 ring-inset ring-dashed ring-[var(--brand-accent)]/40' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {isEditMode && (
          <div className="mb-4 flex justify-end">
            <button
              type="button"
              onClick={() => openEditorFor('sectors')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#0C1F2E] text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>تعديل قطاعات المنشآت</span>
            </button>
          </div>
        )}

        <div className="max-w-2xl mb-12">
          <p className="text-xs sm:text-sm font-medium text-[var(--brand-accent)] mb-2">
            {sectorsSection.kicker}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C1F2E] [text-wrap:balance] mb-3">
            {sectorsSection.title}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {sectorsSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sectors.map((sector) => (
            <article
              key={sector.id}
              className="bg-[#F8FAFB] border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col justify-between p-6 relative"
            >
              {isEditMode && (
                <button
                  type="button"
                  onClick={() => openEditorFor('sectors', sector.id)}
                  className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-[#0C1F2E]/90 text-white rounded-md hover:bg-[#0C1F2E] cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>تعديل</span>
                </button>
              )}

              <div>
                <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-200/80">
                  <div className="w-11 h-11 rounded-xl border border-[var(--brand-accent)]/25 bg-white flex items-center justify-center shrink-0">
                    <span className="font-display text-sm font-bold text-[var(--brand-accent)]">
                      {sector.initials}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                    {sector.number}
                  </span>
                </div>

                <p className="text-xs text-slate-500 mb-2">
                  <span>{sector.targetTag}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{sector.capacityInfo}</span>
                </p>

                <h3 className="font-display text-lg font-bold text-[#0C1F2E] mb-2.5 leading-snug">
                  {sector.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {sector.summary}
                </p>

                <ul className="space-y-2 mb-6">
                  {sector.includedModules.map((mod, idx) => (
                    <li key={`${mod}-${idx}`} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200/70">
                <button
                  type="button"
                  onClick={() => onSelectSector(sector.id)}
                  className="min-h-[40px] w-full inline-flex items-center justify-between text-sm font-semibold text-[#0C1F2E] hover:text-[var(--brand-accent)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] rounded-sm"
                >
                  <span>اطلب عرضاً لهذا القطاع</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
