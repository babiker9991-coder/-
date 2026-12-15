import { Edit3 } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

export function StandardsAndProofSection() {
  const { content, isEditMode, openEditorFor } = useSiteContent();
  const { standardsSection, standards, proofs } = content;

  return (
    <section
      id="standards"
      className={`py-16 lg:py-24 bg-[#0C1F2E] text-white ${
        isEditMode ? 'ring-1 ring-inset ring-dashed ring-[#5EEAD4]/50' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {isEditMode && (
          <div className="mb-4 flex justify-end">
            <button
              type="button"
              onClick={() => openEditorFor('standards')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white text-[#0C1F2E] rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>تعديل المعايير والشهادات</span>
            </button>
          </div>
        )}

        {/* Top Row: About & Clinical Standards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-14 lg:pb-16 border-b border-white/15">
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#5EEAD4] tracking-wide mb-3">
              {standardsSection.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white [text-wrap:balance] leading-snug mb-4">
              {standardsSection.title}
            </h2>
            <p className="text-base text-slate-300 leading-relaxed tracking-[0.01em]">
              {standardsSection.subtitle}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
            {standards.map((standard, idx) => (
              <div
                key={`${standard.number}-${idx}`}
                className="border border-white/15 rounded-xl p-5 bg-white/[0.03]"
              >
                <div className="font-mono text-sm font-medium text-[#5EEAD4] tabular-nums mb-3">
                  {standard.number}
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2 leading-snug">
                  {standard.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {standard.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row: Adjacent Claim-to-Proof Evidence & Attributable Outcomes */}
        <div className="pt-14 lg:pt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#5EEAD4] tracking-wide mb-2">
                {standardsSection.proofKicker}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                {standardsSection.proofTitle}
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {proofs.map((proof) => (
              <article
                key={proof.id}
                className="border border-white/15 rounded-2xl p-6 sm:p-8 bg-white/[0.04] flex flex-col justify-between"
              >
                <div>
                  <div className="pb-5 mb-5 border-b border-white/10">
                    <div className="font-display text-2xl sm:text-3xl font-bold text-[#5EEAD4] tabular-nums mb-1">
                      {proof.metric}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300">
                      {proof.metricContext}
                    </p>
                  </div>

                  <blockquote className="text-sm sm:text-base text-slate-100 leading-[1.8] mb-6">
                    «{proof.quote}»
                  </blockquote>
                </div>

                <div className="text-xs sm:text-sm text-slate-300">
                  <span className="font-semibold text-white">{proof.personName}</span>
                  <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
                  <span>{proof.personRole}</span>
                  <span className="mx-2 text-slate-500" aria-hidden="true">·</span>
                  <span className="text-slate-400">{proof.organization}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
