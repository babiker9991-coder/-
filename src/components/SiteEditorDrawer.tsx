import { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Download,
  Edit3,
  Eye,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  COLOR_PRESETS,
  DEFAULT_SITE_CONTENT,
  FacilitySector,
  PlatformCategory,
  PlatformModule,
} from '../data/medicalData';
import { EditorTab, useSiteContent } from '../context/SiteContentContext';

const TABS: { id: EditorTab; label: string }[] = [
  { id: 'brand', label: 'الهوية والألوان' },
  { id: 'hero', label: 'الرئيسية' },
  { id: 'modules', label: 'وحدات التطبيق' },
  { id: 'standards', label: 'الأمان والنتائج' },
  { id: 'sectors', label: 'قطاعات المنشآت' },
  { id: 'faq_contact', label: 'الأسئلة والتواصل' },
];

function darkenHex(hex: string, amount = 0.2): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const num = parseInt(clean, 16);
  const r = Math.max(0, Math.floor(((num >> 16) & 0xff) * (1 - amount)));
  const g = Math.max(0, Math.floor(((num >> 8) & 0xff) * (1 - amount)));
  const b = Math.max(0, Math.floor((num & 0xff) * (1 - amount)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function readImageFile(
  file: File,
  onSuccess: (dataUrl: string) => void
): void {
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      onSuccess(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

function moveItem<T>(list: T[], index: number, direction: -1 | 1): T[] {
  const nextIndex = index + direction;
  if (nextIndex < 0 || nextIndex >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(index, 1);
  copy.splice(nextIndex, 0, item);
  return copy;
}

const INPUT_CLASS =
  'w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white text-[#0C1F2E] focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)]';
const LABEL_CLASS = 'block text-xs font-semibold text-slate-700 mb-1';

export function SiteEditorDrawer() {
  const {
    content,
    isEditMode,
    isDrawerOpen,
    activeTab,
    focusedItemId,
    setIsEditMode,
    setIsDrawerOpen,
    setActiveTab,
    setFocusedItemId,
    updateContent,
    resetToDefault,
    exportConfig,
    importConfig,
  } = useSiteContent();

  const [confirmReset, setConfirmReset] = useState(false);
  const [importMessage, setImportMessage] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement>(null);

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const res = importConfig(reader.result);
        setImportMessage(
          res.ok ? 'تم استيراد التعديلات بنجاح.' : res.error || 'حدث خطأ أثناء الاستيراد.'
        );
        setTimeout(() => setImportMessage(null), 4000);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const categoryLabels: Record<Exclude<PlatformCategory, 'all'>, string> = {
    patient_app: 'تجربة المريض والتطبيق',
    clinic_ops: 'إدارة المنشأة والعيادات',
    integrations: 'التكامل والأمان',
  };

  return (
    <>
      {!isDrawerOpen && (
        <div className="fixed bottom-5 left-5 z-40 flex items-center gap-2">
          {isEditMode && (
            <button
              type="button"
              onClick={() => setIsEditMode(false)}
              className="min-h-[42px] px-3.5 py-2 text-xs font-medium bg-white text-[#0C1F2E] border border-slate-300 rounded-full shadow-md hover:bg-slate-50 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>وضع المعاينة</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setIsEditMode(true);
              setIsDrawerOpen(true);
            }}
            className="min-h-[42px] px-4 py-2 text-xs sm:text-sm font-medium bg-[#0C1F2E] text-white rounded-full shadow-lg hover:bg-slate-800 transition-colors inline-flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)]"
          >
            <Edit3 className="w-4 h-4" />
            <span>تعديل الموقع</span>
          </button>
        </div>
      )}

      {isDrawerOpen && (
        <aside
          aria-label="محرر محتوى الموقع"
          className="fixed inset-y-0 left-0 z-50 w-full max-w-[460px] bg-white border-r border-slate-200 shadow-2xl flex flex-col"
        >
          <div className="px-5 py-4 border-b border-slate-200 bg-[#F8FAFB] flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-[#0C1F2E]">
                محرر الموقع المباشر
              </h2>
              <p className="text-xs text-slate-500">
                كل تعديل يُحفظ تلقائياً ويظهر فوراً على الصفحة
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsEditMode(!isEditMode)}
                className={`min-h-[36px] px-2.5 py-1 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  isEditMode
                    ? 'border-[var(--brand-accent)]/40 bg-[var(--brand-accent)]/10 text-[var(--brand-accent)]'
                    : 'border-slate-200 bg-white text-slate-600'
                }`}
              >
                {isEditMode ? 'تحديد الأقسام: مفعل' : 'تحديد الأقسام: معطل'}
              </button>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(false)}
                aria-label="إغلاق لوحة التحرير"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-[#0C1F2E] hover:bg-slate-200/70 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="px-5 py-2.5 border-b border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={exportConfig}
                className="px-2.5 py-1.5 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>تصدير</span>
              </button>
              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                className="px-2.5 py-1.5 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>استيراد</span>
              </button>
              <input
                ref={importInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="px-2.5 py-1.5 rounded-md text-rose-700 hover:bg-rose-50 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>استعادة الافتراضي</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <span className="text-rose-700 font-medium">تأكيد الاستعادة؟</span>
                <button
                  type="button"
                  onClick={() => {
                    resetToDefault();
                    setConfirmReset(false);
                  }}
                  className="px-2 py-1 rounded bg-rose-700 text-white hover:bg-rose-800 cursor-pointer"
                >
                  نعم
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2 py-1 rounded border border-slate-200 text-slate-600 cursor-pointer"
                >
                  إلغاء
                </button>
              </div>
            )}
          </div>

          {importMessage && (
            <div className="px-5 py-2 bg-[var(--brand-accent)]/10 text-[var(--brand-accent)] text-xs font-medium border-b border-[var(--brand-accent)]/20">
              {importMessage}
            </div>
          )}

          <div className="px-4 py-2.5 border-b border-slate-200 bg-slate-50 flex flex-wrap gap-1.5">
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setFocusedItemId(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0C1F2E] text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:text-[#0C1F2E]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {/* TAB 1: BRAND & COLORS */}
            {activeTab === 'brand' && (
              <div className="space-y-5">
                <div className="space-y-3">
                  <h3 className="font-display text-sm font-bold text-[#0C1F2E]">
                    الهوية والشعار النصي
                  </h3>
                  <div>
                    <label className={LABEL_CLASS}>اسم العلامة المختصر (الشريط العلوي)</label>
                    <input
                      type="text"
                      value={content.brand.shortName}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          brand: { ...prev.brand, shortName: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>الاسم الكامل للشركة</label>
                    <input
                      type="text"
                      value={content.brand.fullName}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          brand: { ...prev.brand, fullName: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>الوصف المختصر في التذييل</label>
                    <textarea
                      rows={3}
                      value={content.brand.footerSummary}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          brand: { ...prev.brand, footerSummary: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>عبارة الاعتماد (التذييل)</label>
                    <input
                      type="text"
                      value={content.brand.licenseLabel}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          brand: { ...prev.brand, licenseLabel: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <h3 className="font-display text-sm font-bold text-[#0C1F2E] mb-3">
                    اللون المميز للموقع
                  </h3>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    {COLOR_PRESETS.map((preset) => {
                      const isSelected =
                        content.brand.accentColor.toLowerCase() ===
                        preset.accent.toLowerCase();
                      return (
                        <button
                          key={preset.accent}
                          type="button"
                          onClick={() =>
                            updateContent((prev) => ({
                              ...prev,
                              brand: {
                                ...prev.brand,
                                accentColor: preset.accent,
                                accentHoverColor: preset.hover,
                              },
                            }))
                          }
                          className={`flex items-center justify-between px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer ${
                            isSelected
                              ? 'border-[#0C1F2E] bg-slate-50'
                              : 'border-slate-200 bg-white hover:bg-slate-50'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className="w-4 h-4 rounded-full shrink-0"
                              style={{ backgroundColor: preset.accent }}
                            />
                            <span>{preset.name}</span>
                          </span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#0C1F2E]" />}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="text-xs font-medium text-slate-600">لون مخصص:</label>
                    <input
                      type="color"
                      value={content.brand.accentColor}
                      onChange={(e) => {
                        const color = e.target.value;
                        updateContent((prev) => ({
                          ...prev,
                          brand: {
                            ...prev.brand,
                            accentColor: color,
                            accentHoverColor: darkenHex(color, 0.2),
                          },
                        }));
                      }}
                      className="w-10 h-9 rounded border border-slate-300 cursor-pointer p-0.5 bg-white"
                    />
                    <span className="font-mono text-xs text-slate-500" dir="ltr">
                      {content.brand.accentColor}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <h3 className="font-display text-sm font-bold text-[#0C1F2E]">
                    روابط الشريط العلوي
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLASS}>رابط 1</label>
                      <input
                        type="text"
                        value={content.nav.modulesLabel}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            nav: { ...prev.nav, modulesLabel: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>رابط 2</label>
                      <input
                        type="text"
                        value={content.nav.standardsLabel}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            nav: { ...prev.nav, standardsLabel: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>رابط 3</label>
                      <input
                        type="text"
                        value={content.nav.sectorsLabel}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            nav: { ...prev.nav, sectorsLabel: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>رابط 4</label>
                      <input
                        type="text"
                        value={content.nav.faqLabel}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            nav: { ...prev.nav, faqLabel: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>رابط 5</label>
                      <input
                        type="text"
                        value={content.nav.contactLabel}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            nav: { ...prev.nav, contactLabel: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>زر الحجز العلوي</label>
                      <input
                        type="text"
                        value={content.nav.ctaLabel}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            nav: { ...prev.nav, ctaLabel: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: HERO & KPIS */}
            {activeTab === 'hero' && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="font-display text-sm font-bold text-[#0C1F2E]">
                    الواجهة الرئيسية
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLASS}>العبارة التمهيدية 1</label>
                      <input
                        type="text"
                        value={content.hero.kickerRegion}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            hero: { ...prev.hero, kickerRegion: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>العبارة التمهيدية 2</label>
                      <input
                        type="text"
                        value={content.hero.kickerTag}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            hero: { ...prev.hero, kickerTag: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>العنوان الرئيسي</label>
                    <textarea
                      rows={2}
                      value={content.hero.headline}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, headline: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>النص التعريفي</label>
                    <textarea
                      rows={3}
                      value={content.hero.subheadline}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, subheadline: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLASS}>نص الزر الرئيسي</label>
                      <input
                        type="text"
                        value={content.hero.primaryCta}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            hero: { ...prev.hero, primaryCta: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>نص الزر الثانوي</label>
                      <input
                        type="text"
                        value={content.hero.secondaryCta}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            hero: { ...prev.hero, secondaryCta: e.target.value },
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>صورة الواجهة الرئيسية (رابط أو رفع من جهازك)</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={content.hero.imageSrc}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          hero: { ...prev.hero, imageSrc: e.target.value },
                        }))
                      }
                      className={`${INPUT_CLASS} text-left mb-2`}
                    />
                    <div className="flex items-center gap-2">
                      <label className="px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer inline-flex items-center gap-1.5">
                        <Upload className="w-3.5 h-3.5" />
                        <span>رفع صورة جديدة</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              readImageFile(file, (dataUrl) =>
                                updateContent((prev) => ({
                                  ...prev,
                                  hero: { ...prev.hero, imageSrc: dataUrl },
                                }))
                              );
                            }
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((prev) => ({
                            ...prev,
                            hero: { ...prev.hero, imageSrc: DEFAULT_SITE_CONTENT.hero.imageSrc },
                          }))
                        }
                        className="px-3 py-1.5 text-xs text-slate-600 hover:text-[#0C1F2E] cursor-pointer"
                      >
                        الصورة الافتراضية
                      </button>
                    </div>
                  </div>
                </div>

                {/* KPIs */}
                <div className="pt-5 border-t border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-[#0C1F2E]">
                      شريط الأرقام والمؤشرات
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateContent((prev) => ({
                          ...prev,
                          kpis: [
                            ...prev.kpis,
                            { value: '100%', label: 'مؤشر جديد', detail: 'وصف مختصر للمؤشر' },
                          ],
                        }))
                      }
                      className="px-2.5 py-1 text-xs font-medium bg-[var(--brand-accent)] text-white rounded-md inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>إضافة مؤشر</span>
                    </button>
                  </div>

                  {content.kpis.map((kpi, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl border border-slate-200 bg-[#F8FAFB] space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-600">مؤشر #{idx + 1}</span>
                        {content.kpis.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateContent((prev) => ({
                                ...prev,
                                kpis: prev.kpis.filter((_, i) => i !== idx),
                              }))
                            }
                            aria-label="حذف المؤشر"
                            className="text-rose-600 hover:text-rose-800 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={kpi.value}
                          placeholder="الرقم"
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              kpis: prev.kpis.map((item, i) =>
                                i === idx ? { ...item, value: e.target.value } : item
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                        <input
                          type="text"
                          value={kpi.label}
                          placeholder="العنوان"
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              kpis: prev.kpis.map((item, i) =>
                                i === idx ? { ...item, label: e.target.value } : item
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <input
                        type="text"
                        value={kpi.detail}
                        placeholder="التفصيل"
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            kpis: prev.kpis.map((item, i) =>
                              i === idx ? { ...item, detail: e.target.value } : item
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: PLATFORM MODULES */}
            {activeTab === 'modules' && (
              <div className="space-y-5">
                <div className="space-y-3">
                  <h3 className="font-display text-sm font-bold text-[#0C1F2E]">
                    عناوين قسم مميزات التطبيق
                  </h3>
                  <input
                    type="text"
                    value={content.modulesSection.kicker}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        modulesSection: {
                          ...prev.modulesSection,
                          kicker: e.target.value,
                        },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                  <input
                    type="text"
                    value={content.modulesSection.title}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        modulesSection: {
                          ...prev.modulesSection,
                          title: e.target.value,
                        },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                  <textarea
                    rows={2}
                    value={content.modulesSection.subtitle}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        modulesSection: {
                          ...prev.modulesSection,
                          subtitle: e.target.value,
                        },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-[#0C1F2E]">
                      وحدات المنظومة ({content.modules.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        const newId = `module-${Date.now()}`;
                        const nextNum = `${String(content.modules.length + 1).padStart(2, '0')}.`;
                        const newModule: PlatformModule = {
                          id: newId,
                          number: nextNum,
                          title: 'وحدة تقنية جديدة',
                          category: 'clinic_ops',
                          categoryLabel: categoryLabels.clinic_ops,
                          availabilityLabel: 'متاحة في جميع الباقات',
                          summary: 'وصف مختصر لإمكانات هذه الوحدة للمنشآت الصحية.',
                          outcome: 'تحسين ملموس في سرعة العمليات ودقة البيانات',
                          highlights: ['ميزة تقنية أولى', 'ميزة تقنية ثانية'],
                        };
                        updateContent((prev) => ({
                          ...prev,
                          modules: [...prev.modules, newModule],
                        }));
                        setFocusedItemId(newId);
                      }}
                      className="px-3 py-1.5 text-xs font-medium bg-[var(--brand-accent)] text-white rounded-lg inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>إضافة وحدة</span>
                    </button>
                  </div>

                  {content.modules.map((mod, idx) => {
                    const isFocused = focusedItemId === mod.id;
                    return (
                      <div
                        key={mod.id}
                        className={`p-4 rounded-xl border space-y-3 ${
                          isFocused
                            ? 'border-[var(--brand-accent)] bg-[var(--brand-accent)]/[0.03]'
                            : 'border-slate-200 bg-[#F8FAFB]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#0C1F2E] truncate">
                            {mod.number} {mod.title}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                updateContent((prev) => ({
                                  ...prev,
                                  modules: moveItem(prev.modules, idx, -1),
                                }))
                              }
                              aria-label="نقل للأعلى"
                              className="p-1 text-slate-500 hover:text-[#0C1F2E] cursor-pointer"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateContent((prev) => ({
                                  ...prev,
                                  modules: moveItem(prev.modules, idx, 1),
                                }))
                              }
                              aria-label="نقل للأسفل"
                              className="p-1 text-slate-500 hover:text-[#0C1F2E] cursor-pointer"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            {content.modules.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  updateContent((prev) => ({
                                    ...prev,
                                    modules: prev.modules.filter((m) => m.id !== mod.id),
                                  }))
                                }
                                aria-label="حذف الوحدة"
                                className="p-1 text-rose-600 hover:text-rose-800 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-4 gap-2">
                          <div>
                            <label className={LABEL_CLASS}>الترقيم</label>
                            <input
                              type="text"
                              value={mod.number}
                              onChange={(e) =>
                                updateContent((prev) => ({
                                  ...prev,
                                  modules: prev.modules.map((m) =>
                                    m.id === mod.id ? { ...m, number: e.target.value } : m
                                  ),
                                }))
                              }
                              className={INPUT_CLASS}
                            />
                          </div>
                          <div className="col-span-3">
                            <label className={LABEL_CLASS}>اسم الوحدة</label>
                            <input
                              type="text"
                              value={mod.title}
                              onChange={(e) =>
                                updateContent((prev) => ({
                                  ...prev,
                                  modules: prev.modules.map((m) =>
                                    m.id === mod.id ? { ...m, title: e.target.value } : m
                                  ),
                                }))
                              }
                              className={INPUT_CLASS}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className={LABEL_CLASS}>التصنيف</label>
                            <select
                              value={mod.category}
                              onChange={(e) => {
                                const cat = e.target.value as Exclude<PlatformCategory, 'all'>;
                                updateContent((prev) => ({
                                  ...prev,
                                  modules: prev.modules.map((m) =>
                                    m.id === mod.id
                                      ? {
                                          ...m,
                                          category: cat,
                                          categoryLabel: categoryLabels[cat],
                                        }
                                      : m
                                  ),
                                }));
                              }}
                              className={INPUT_CLASS}
                            >
                              <option value="patient_app">تجربة المريض والتطبيق</option>
                              <option value="clinic_ops">إدارة المنشأة والعيادات</option>
                              <option value="integrations">التكامل والأمان</option>
                            </select>
                          </div>
                          <div>
                            <label className={LABEL_CLASS}>الوصف الجانبي</label>
                            <input
                              type="text"
                              value={mod.availabilityLabel}
                              onChange={(e) =>
                                updateContent((prev) => ({
                                  ...prev,
                                  modules: prev.modules.map((m) =>
                                    m.id === mod.id
                                      ? { ...m, availabilityLabel: e.target.value }
                                      : m
                                  ),
                                }))
                              }
                              className={INPUT_CLASS}
                            />
                          </div>
                        </div>

                        <div>
                          <label className={LABEL_CLASS}>الشرح</label>
                          <textarea
                            rows={2}
                            value={mod.summary}
                            onChange={(e) =>
                              updateContent((prev) => ({
                                ...prev,
                                modules: prev.modules.map((m) =>
                                  m.id === mod.id ? { ...m, summary: e.target.value } : m
                                ),
                              }))
                            }
                            className={INPUT_CLASS}
                          />
                        </div>

                        <div>
                          <label className={LABEL_CLASS}>العائد التشغيلي</label>
                          <input
                            type="text"
                            value={mod.outcome}
                            onChange={(e) =>
                              updateContent((prev) => ({
                                ...prev,
                                modules: prev.modules.map((m) =>
                                  m.id === mod.id ? { ...m, outcome: e.target.value } : m
                                ),
                              }))
                            }
                            className={INPUT_CLASS}
                          />
                        </div>

                        <div>
                          <label className={LABEL_CLASS}>المزايا (سطر لكل ميزة)</label>
                          <textarea
                            rows={3}
                            value={mod.highlights.join('\n')}
                            onChange={(e) =>
                              updateContent((prev) => ({
                                ...prev,
                                modules: prev.modules.map((m) =>
                                  m.id === mod.id
                                    ? {
                                        ...m,
                                        highlights: e.target.value
                                          .split('\n')
                                          .map((line) => line.trim())
                                          .filter(Boolean),
                                      }
                                    : m
                                ),
                              }))
                            }
                            className={INPUT_CLASS}
                          />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={Boolean(mod.featuredSpan)}
                              onChange={(e) =>
                                updateContent((prev) => ({
                                  ...prev,
                                  modules: prev.modules.map((m) =>
                                    m.id === mod.id
                                      ? { ...m, featuredSpan: e.target.checked }
                                      : m
                                  ),
                                }))
                              }
                            />
                            <span>بطاقة عريضة مميزة</span>
                          </label>

                          <div className="flex items-center gap-2">
                            <label className="px-2.5 py-1 text-xs bg-white border border-slate-200 rounded-md cursor-pointer hover:bg-slate-50 inline-flex items-center gap-1">
                              <Upload className="w-3 h-3" />
                              <span>{mod.image ? 'تغيير الصورة' : 'إضافة صورة'}</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    readImageFile(file, (dataUrl) =>
                                      updateContent((prev) => ({
                                        ...prev,
                                        modules: prev.modules.map((m) =>
                                          m.id === mod.id ? { ...m, image: dataUrl } : m
                                        ),
                                      }))
                                    );
                                  }
                                }}
                              />
                            </label>
                            {mod.image && (
                              <button
                                type="button"
                                onClick={() =>
                                  updateContent((prev) => ({
                                    ...prev,
                                    modules: prev.modules.map((m) =>
                                      m.id === mod.id ? { ...m, image: undefined } : m
                                    ),
                                  }))
                                }
                                className="text-xs text-rose-600 hover:underline cursor-pointer"
                              >
                                إزالة الصورة
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 4: STANDARDS & PROOFS */}
            {activeTab === 'standards' && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="font-display text-sm font-bold text-[#0C1F2E]">
                    قسم الأمان والتكامل
                  </h3>
                  <input
                    type="text"
                    value={content.standardsSection.kicker}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        standardsSection: {
                          ...prev.standardsSection,
                          kicker: e.target.value,
                        },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                  <textarea
                    rows={2}
                    value={content.standardsSection.title}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        standardsSection: {
                          ...prev.standardsSection,
                          title: e.target.value,
                        },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                  <textarea
                    rows={3}
                    value={content.standardsSection.subtitle}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        standardsSection: {
                          ...prev.standardsSection,
                          subtitle: e.target.value,
                        },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-[#0C1F2E]">
                      المعايير الهندسية ({content.standards.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateContent((prev) => ({
                          ...prev,
                          standards: [
                            ...prev.standards,
                            {
                              number: `${String(prev.standards.length + 1).padStart(2, '0')}.`,
                              title: 'معيار تقني جديد',
                              description: 'وصف المعيار الأمني أو التشغيلي.',
                            },
                          ],
                        }))
                      }
                      className="px-2.5 py-1 text-xs font-medium bg-[var(--brand-accent)] text-white rounded-md inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>إضافة معيار</span>
                    </button>
                  </div>

                  {content.standards.map((std, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl border border-slate-200 bg-[#F8FAFB] space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-600">{std.number}</span>
                        {content.standards.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateContent((prev) => ({
                                ...prev,
                                standards: prev.standards.filter((_, i) => i !== idx),
                              }))
                            }
                            className="text-rose-600 hover:text-rose-800 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={std.title}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            standards: prev.standards.map((item, i) =>
                              i === idx ? { ...item, title: e.target.value } : item
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                      <textarea
                        rows={2}
                        value={std.description}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            standards: prev.standards.map((item, i) =>
                              i === idx ? { ...item, description: e.target.value } : item
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-[#0C1F2E]">
                      نتائج المنشآت الشريكة ({content.proofs.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateContent((prev) => ({
                          ...prev,
                          proofs: [
                            ...prev.proofs,
                            {
                              id: `proof-${Date.now()}`,
                              metric: '50% أسرع',
                              metricContext: 'وصف النتيجة التشغيلية للمنشأة',
                              quote: 'تجربة المنشأة الصحية مع تطبيق الحضري كير...',
                              personName: 'اسم المدير التنفيذي',
                              personRole: 'المنصب',
                              organization: 'اسم المنشأة الصحية',
                            },
                          ],
                        }))
                      }
                      className="px-2.5 py-1 text-xs font-medium bg-[var(--brand-accent)] text-white rounded-md inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>إضافة شهادة</span>
                    </button>
                  </div>

                  {content.proofs.map((proof) => (
                    <div
                      key={proof.id}
                      className="p-3.5 rounded-xl border border-slate-200 bg-[#F8FAFB] space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#0C1F2E]">
                          {proof.organization}
                        </span>
                        {content.proofs.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateContent((prev) => ({
                                ...prev,
                                proofs: prev.proofs.filter((p) => p.id !== proof.id),
                              }))
                            }
                            className="text-rose-600 hover:text-rose-800 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={proof.metric}
                          placeholder="النتيجة الرقمية"
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              proofs: prev.proofs.map((p) =>
                                p.id === proof.id ? { ...p, metric: e.target.value } : p
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                        <input
                          type="text"
                          value={proof.personName}
                          placeholder="الاسم"
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              proofs: prev.proofs.map((p) =>
                                p.id === proof.id ? { ...p, personName: e.target.value } : p
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <input
                        type="text"
                        value={proof.metricContext}
                        placeholder="سياق الرقم"
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            proofs: prev.proofs.map((p) =>
                              p.id === proof.id ? { ...p, metricContext: e.target.value } : p
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                      <textarea
                        rows={3}
                        value={proof.quote}
                        placeholder="نص الشهادة"
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            proofs: prev.proofs.map((p) =>
                              p.id === proof.id ? { ...p, quote: e.target.value } : p
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={proof.personRole}
                          placeholder="المنصب"
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              proofs: prev.proofs.map((p) =>
                                p.id === proof.id ? { ...p, personRole: e.target.value } : p
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                        <input
                          type="text"
                          value={proof.organization}
                          placeholder="اسم المنشأة"
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              proofs: prev.proofs.map((p) =>
                                p.id === proof.id ? { ...p, organization: e.target.value } : p
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: FACILITY SECTORS */}
            {activeTab === 'sectors' && (
              <div className="space-y-5">
                <div className="space-y-3">
                  <h3 className="font-display text-sm font-bold text-[#0C1F2E]">
                    عناوين قسم قطاعات المنشآت
                  </h3>
                  <input
                    type="text"
                    value={content.sectorsSection.kicker}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        sectorsSection: {
                          ...prev.sectorsSection,
                          kicker: e.target.value,
                        },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                  <input
                    type="text"
                    value={content.sectorsSection.title}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        sectorsSection: {
                          ...prev.sectorsSection,
                          title: e.target.value,
                        },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                  <textarea
                    rows={2}
                    value={content.sectorsSection.subtitle}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        sectorsSection: {
                          ...prev.sectorsSection,
                          subtitle: e.target.value,
                        },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-[#0C1F2E]">
                      القطاعات المستهدفة ({content.sectors.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        const newSector: FacilitySector = {
                          id: `sector-${Date.now()}`,
                          number: `${String(content.sectors.length + 1).padStart(2, '0')}.`,
                          title: 'قطاع منشأة جديد',
                          targetTag: 'فئة المنشأة',
                          capacityInfo: 'سعة مرنة متعددة الفروع',
                          summary: 'وصف الحل المخصص لهذا النوع من المنشآت الصحية.',
                          includedModules: ['تطبيق المراجعين', 'لوحة التحكم السحابية'],
                          initials: 'م ص',
                        };
                        updateContent((prev) => ({
                          ...prev,
                          sectors: [...prev.sectors, newSector],
                        }));
                        setFocusedItemId(newSector.id);
                      }}
                      className="px-3 py-1.5 text-xs font-medium bg-[var(--brand-accent)] text-white rounded-lg inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>إضافة قطاع</span>
                    </button>
                  </div>

                  {content.sectors.map((sec, idx) => {
                    const isFocused = focusedItemId === sec.id;
                    return (
                      <div
                        key={sec.id}
                        className={`p-4 rounded-xl border space-y-2.5 ${
                          isFocused
                            ? 'border-[var(--brand-accent)] bg-[var(--brand-accent)]/[0.03]'
                            : 'border-slate-200 bg-[#F8FAFB]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#0C1F2E]">
                            {sec.number} {sec.title}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() =>
                                updateContent((prev) => ({
                                  ...prev,
                                  sectors: moveItem(prev.sectors, idx, -1),
                                }))
                              }
                              className="p-1 text-slate-500 hover:text-[#0C1F2E] cursor-pointer"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateContent((prev) => ({
                                  ...prev,
                                  sectors: moveItem(prev.sectors, idx, 1),
                                }))
                              }
                              className="p-1 text-slate-500 hover:text-[#0C1F2E] cursor-pointer"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            {content.sectors.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  updateContent((prev) => ({
                                    ...prev,
                                    sectors: prev.sectors.filter((s) => s.id !== sec.id),
                                  }))
                                }
                                className="p-1 text-rose-600 hover:text-rose-800 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-4 gap-2">
                          <div>
                            <label className={LABEL_CLASS}>الرمز</label>
                            <input
                              type="text"
                              value={sec.initials}
                              onChange={(e) =>
                                updateContent((prev) => ({
                                  ...prev,
                                  sectors: prev.sectors.map((s) =>
                                    s.id === sec.id ? { ...s, initials: e.target.value } : s
                                  ),
                                }))
                              }
                              className={INPUT_CLASS}
                            />
                          </div>
                          <div className="col-span-3">
                            <label className={LABEL_CLASS}>اسم القطاع</label>
                            <input
                              type="text"
                              value={sec.title}
                              onChange={(e) =>
                                updateContent((prev) => ({
                                  ...prev,
                                  sectors: prev.sectors.map((s) =>
                                    s.id === sec.id ? { ...s, title: e.target.value } : s
                                  ),
                                }))
                              }
                              className={INPUT_CLASS}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={sec.targetTag}
                            placeholder="الفئة"
                            onChange={(e) =>
                              updateContent((prev) => ({
                                ...prev,
                                sectors: prev.sectors.map((s) =>
                                  s.id === sec.id ? { ...s, targetTag: e.target.value } : s
                                ),
                              }))
                            }
                            className={INPUT_CLASS}
                          />
                          <input
                            type="text"
                            value={sec.capacityInfo}
                            placeholder="السعة"
                            onChange={(e) =>
                              updateContent((prev) => ({
                                ...prev,
                                sectors: prev.sectors.map((s) =>
                                  s.id === sec.id ? { ...s, capacityInfo: e.target.value } : s
                                ),
                              }))
                            }
                            className={INPUT_CLASS}
                          />
                        </div>

                        <textarea
                          rows={2}
                          value={sec.summary}
                          placeholder="وصف القطاع"
                          onChange={(e) =>
                            updateContent((prev) => ({
                              ...prev,
                              sectors: prev.sectors.map((s) =>
                                s.id === sec.id ? { ...s, summary: e.target.value } : s
                              ),
                            }))
                          }
                          className={INPUT_CLASS}
                        />

                        <div>
                          <label className={LABEL_CLASS}>الوحدات المشمولة (سطر لكل وحدة)</label>
                          <textarea
                            rows={3}
                            value={sec.includedModules.join('\n')}
                            onChange={(e) =>
                              updateContent((prev) => ({
                                ...prev,
                                sectors: prev.sectors.map((s) =>
                                  s.id === sec.id
                                    ? {
                                        ...s,
                                        includedModules: e.target.value
                                          .split('\n')
                                          .map((line) => line.trim())
                                          .filter(Boolean),
                                      }
                                    : s
                                ),
                              }))
                            }
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 6: FAQ & CONTACT */}
            {activeTab === 'faq_contact' && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="font-display text-sm font-bold text-[#0C1F2E]">
                    نصوص قسم طلب العرض التجريبي
                  </h3>
                  <input
                    type="text"
                    value={content.demoSection.title}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        demoSection: { ...prev.demoSection, title: e.target.value },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                  <textarea
                    rows={2}
                    value={content.demoSection.subtitle}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        demoSection: { ...prev.demoSection, subtitle: e.target.value },
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <h3 className="font-display text-sm font-bold text-[#0C1F2E]">
                    بيانات التواصل والمقر
                  </h3>
                  <div>
                    <label className={LABEL_CLASS}>الهاتف الموحد</label>
                    <input
                      type="text"
                      dir="ltr"
                      value={content.contact.phone}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, phone: e.target.value },
                        }))
                      }
                      className={`${INPUT_CLASS} text-right`}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>البريد الإلكتروني</label>
                    <input
                      type="email"
                      dir="ltr"
                      value={content.contact.email}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, email: e.target.value },
                        }))
                      }
                      className={`${INPUT_CLASS} text-right`}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>العنوان</label>
                    <input
                      type="text"
                      value={content.contact.address}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, address: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>ساعات العمل التفصيلية</label>
                    <textarea
                      rows={2}
                      value={content.contact.hours}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, hours: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>ساعات الدعم المختصرة (التذييل)</label>
                    <input
                      type="text"
                      value={content.contact.supportHoursShort}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, supportHoursShort: e.target.value },
                        }))
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-[#0C1F2E]">
                      الأسئلة الشائعة ({content.faqs.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        updateContent((prev) => ({
                          ...prev,
                          faqs: [
                            ...prev.faqs,
                            {
                              id: `faq-${Date.now()}`,
                              question: 'سؤال جديد حول المنصة؟',
                              answer: 'الإجابة التوضيحية التفصيلية هنا.',
                            },
                          ],
                        }))
                      }
                      className="px-2.5 py-1 text-xs font-medium bg-[var(--brand-accent)] text-white rounded-md inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>إضافة سؤال</span>
                    </button>
                  </div>

                  {content.faqs.map((faq, idx) => (
                    <div
                      key={faq.id}
                      className="p-3.5 rounded-xl border border-slate-200 bg-[#F8FAFB] space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-600">سؤال #{idx + 1}</span>
                        {content.faqs.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateContent((prev) => ({
                                ...prev,
                                faqs: prev.faqs.filter((f) => f.id !== faq.id),
                              }))
                            }
                            className="text-rose-600 hover:text-rose-800 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={faq.question}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            faqs: prev.faqs.map((f) =>
                              f.id === faq.id ? { ...f, question: e.target.value } : f
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                      <textarea
                        rows={3}
                        value={faq.answer}
                        onChange={(e) =>
                          updateContent((prev) => ({
                            ...prev,
                            faqs: prev.faqs.map((f) =>
                              f.id === faq.id ? { ...f, answer: e.target.value } : f
                            ),
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      )}
    </>
  );
}
