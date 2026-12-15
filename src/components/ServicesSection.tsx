import { useState } from 'react';
import { ArrowLeft, Check, Edit3, X } from 'lucide-react';
import { PlatformCategory, PlatformModule } from '../data/medicalData';
import { useSiteContent } from '../context/SiteContentContext';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectModuleForDemo: (moduleId: string) => void;
}

const CATEGORY_TABS: { id: PlatformCategory; label: string }[] = [
  { id: 'all', label: 'جميع الوحدات' },
  { id: 'patient_app', label: 'تجربة المريض والتطبيق' },
  { id: 'clinic_ops', label: 'إدارة المنشأة والعيادات' },
  { id: 'integrations', label: 'التكامل والأمان' },
];

export function ServicesSection({ onSelectModuleForDemo }: ServicesSectionProps) {
  const { content, isEditMode, openEditorFor } = useSiteContent();
  const [activeCategory, setActiveCategory] = useState<PlatformCategory>('all');
  const [activeModuleModal, setActiveModuleModal] = useState<PlatformModule | null>(null);

  const filteredModules =
    activeCategory === 'all'
      ? content.modules
      : content.modules.filter((mod) => mod.category === activeCategory);

  return (
    <section
      id="modules"
      className={`py-16 lg:py-24 bg-[#F8FAFB] ${
        isEditMode ? 'ring-1 ring-inset ring-dashed ring-[var(--brand-accent)]/40' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {isEditMode && (
          <div className="mb-4 flex justify-end">
            <button
              type="button"
              onClick={() => openEditorFor('modules')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#0C1F2E] text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>تعديل وحدات التطبيق والمنصة</span>
            </button>
          </div>
        )}

        {/* Section Heading & Functional Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[var(--brand-accent)] mb-2">
              {content.modulesSection.kicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0C1F2E] [text-wrap:balance] mb-3">
              {content.modulesSection.title}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {content.modulesSection.subtitle}
            </p>
          </div>

          {/* Interactive Category Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="تصنيف وحدات التطبيق"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-slate-200/70 rounded-xl self-start lg:self-end"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] ${
                    isActive
                      ? 'bg-white text-[#0C1F2E] shadow-xs'
                      : 'text-slate-600 hover:text-[#0C1F2E]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((mod) => {
            const isWide = mod.featuredSpan && activeCategory === 'all';
            return (
              <article
                key={mod.id}
                className={`bg-white border border-slate-200/90 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[var(--brand-accent)]/45 relative ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                {isEditMode && (
                  <button
                    type="button"
                    onClick={() => openEditorFor('modules', mod.id)}
                    className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-[#0C1F2E]/90 text-white rounded-md hover:bg-[#0C1F2E] cursor-pointer"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>تعديل</span>
                  </button>
                )}

                <div className={isWide && mod.image ? 'grid grid-cols-1 md:grid-cols-12 h-full' : 'flex flex-col h-full'}>
                  {mod.image && (
                    <div
                      className={
                        isWide
                          ? 'md:col-span-5 h-56 md:h-full bg-slate-100 overflow-hidden'
                          : 'h-52 w-full bg-slate-100 overflow-hidden border-b border-slate-100'
                      }
                    >
                      <ResilientImage
                        src={mod.image}
                        alt={mod.imageAlt || mod.title}
                        fallbackTitle={mod.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className={`p-6 sm:p-7 flex flex-col justify-between ${isWide && mod.image ? 'md:col-span-7' : 'flex-1'}`}>
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-slate-500 mb-3">
                        <span className="font-mono font-medium text-[var(--brand-accent)] tabular-nums">
                          {mod.number}
                        </span>
                        <div className="flex items-center gap-2 truncate">
                          <span>{mod.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{mod.availabilityLabel}</span>
                        </div>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#0C1F2E] mb-3 leading-snug">
                        {mod.title}
                      </h3>

                      <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-5">
                        {mod.summary}
                      </p>

                      <ul className="space-y-2 mb-6">
                        {mod.highlights.map((item, idx) => (
                          <li key={`${item}-${idx}`} className="flex items-start gap-2.5 text-sm text-slate-700">
                            <Check className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-1" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectModuleForDemo(mod.id)}
                        className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-accent)] hover:text-[var(--brand-accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] rounded-sm"
                      >
                        <span>اطلب تجربة هذه الوحدة</span>
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveModuleModal(mod)}
                        className="min-h-[40px] px-3.5 py-1.5 text-xs font-medium text-slate-600 hover:text-[#0C1F2E] bg-slate-100 hover:bg-slate-200/70 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
                      >
                        تفاصيل المزايا
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Module Detail Modal */}
      {activeModuleModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="module-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0C1F2E]/60 backdrop-blur-xs"
          onClick={() => setActiveModuleModal(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs text-slate-500 mb-1">
                  <span className="font-mono text-[var(--brand-accent)] tabular-nums">{activeModuleModal.number}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{activeModuleModal.categoryLabel}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{activeModuleModal.availabilityLabel}</span>
                </p>
                <h3 id="module-modal-title" className="font-display text-xl sm:text-2xl font-bold text-[#0C1F2E]">
                  {activeModuleModal.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModuleModal(null)}
                aria-label="إغلاق نافذة التفاصيل"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-[#0C1F2E] hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
              {activeModuleModal.summary}
            </p>

            <div className="bg-[#F8FAFB] border border-slate-200/80 rounded-xl p-4 mb-5">
              <div className="text-xs font-semibold text-[var(--brand-accent)] mb-1">
                العائد التشغيلي الموثق
              </div>
              <p className="text-sm font-medium text-[#0C1F2E]">
                {activeModuleModal.outcome}
              </p>
            </div>

            <div className="mb-6">
              <h4 className="text-sm font-semibold text-[#0C1F2E] mb-3">
                أبرز الإمكانات التقنية:
              </h4>
              <ul className="space-y-2.5">
                {activeModuleModal.highlights.map((item, idx) => (
                  <li key={`${item}-${idx}`} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setActiveModuleModal(null)}
                className="min-h-[42px] px-4 py-2 text-sm font-medium text-slate-600 hover:text-[#0C1F2E] rounded-lg cursor-pointer"
              >
                إغلاق
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = activeModuleModal.id;
                  setActiveModuleModal(null);
                  onSelectModuleForDemo(id);
                }}
                className="min-h-[42px] px-6 py-2 text-sm font-medium text-white bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] rounded-lg transition-colors cursor-pointer"
              >
                اطلب عرضاً تجريبياً
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
