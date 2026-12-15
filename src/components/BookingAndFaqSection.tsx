import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Edit3,
  MapPin,
  Phone,
} from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

type DemoMode = 'remote' | 'onsite' | 'sandbox';

interface BookingAndFaqSectionProps {
  selectedModuleId: string;
  selectedSectorId: string;
}

interface DemoFormState {
  fullName: string;
  facilityName: string;
  phone: string;
  email: string;
  moduleId: string;
  sectorId: string;
  demoMode: DemoMode;
  preferredDate: string;
  branchesCount: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  facilityName?: string;
  phone?: string;
  email?: string;
  preferredDate?: string;
}

const DEMO_MODES: { id: DemoMode; label: string }[] = [
  { id: 'remote', label: 'عرض مرئي عن بُعد' },
  { id: 'onsite', label: 'زيارة فريقنا لمقركم' },
  { id: 'sandbox', label: 'بيئة تجربة مباشرة' },
];

const BRANCH_OPTIONS = [
  'فرع واحد (1–5 عيادات)',
  'فرع واحد (أكثر من 5 عيادات)',
  'منشأة متعددة الفروع (2–5 فروع)',
  'مجموعة طبية / شبكة (+6 فروع)',
];

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingAndFaqSection({
  selectedModuleId,
  selectedSectorId,
}: BookingAndFaqSectionProps) {
  const { content, isEditMode, openEditorFor } = useSiteContent();
  const { modules, sectors, faqs, demoSection, faqSection, contact } = content;

  const [form, setForm] = useState<DemoFormState>({
    fullName: '',
    facilityName: '',
    phone: '',
    email: '',
    moduleId: selectedModuleId || modules[0]?.id || '',
    sectorId: selectedSectorId || sectors[0]?.id || '',
    demoMode: 'remote',
    preferredDate: getTodayIso(),
    branchesCount: BRANCH_OPTIONS[0],
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(faqs[0]?.id || '');

  useEffect(() => {
    if (selectedModuleId) {
      setForm((prev) => ({
        ...prev,
        moduleId: selectedModuleId,
      }));
      setSubmittedRef(null);
    }
  }, [selectedModuleId]);

  useEffect(() => {
    if (selectedSectorId) {
      setForm((prev) => ({
        ...prev,
        sectorId: selectedSectorId,
      }));
      setSubmittedRef(null);
    }
  }, [selectedSectorId]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = 'يرجى إدخال اسم المسؤول الكامل (3 أحرف على الأقل).';
    }
    if (form.facilityName.trim().length < 2) {
      nextErrors.facilityName = 'يرجى إدخال اسم المنشأة الصحية.';
    }
    const cleanPhone = form.phone.trim();
    if (!/^[+]?[0-9\s-]{8,16}$/.test(cleanPhone)) {
      nextErrors.phone = 'يرجى إدخال رقم جوال أو هاتف صحيح للتواصل.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'صيغة البريد الإلكتروني غير صحيحة.';
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = 'يرجى اختيار التاريخ المناسب للعرض.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const randomCode = Math.floor(10000 + Math.random() * 90000);
    setSubmittedRef(`HC-${randomCode}`);
  };

  const selectedModule = modules.find((m) => m.id === form.moduleId) ?? modules[0];
  const selectedSector = sectors.find((s) => s.id === form.sectorId) ?? sectors[0];
  const demoModeLabel =
    DEMO_MODES.find((m) => m.id === form.demoMode)?.label ?? 'عرض مرئي عن بُعد';

  return (
    <section
      id="booking"
      className={`py-16 lg:py-24 bg-[#F8FAFB] ${
        isEditMode ? 'ring-1 ring-inset ring-dashed ring-[var(--brand-accent)]/40' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {isEditMode && (
          <div className="mb-4 flex justify-end">
            <button
              type="button"
              onClick={() => openEditorFor('faq_contact')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#0C1F2E] text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>تعديل نموذج العرض والأسئلة والتواصل</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* B2B Demo & Proposal Request Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 lg:p-10">
            <div className="mb-7">
              <p className="text-xs sm:text-sm font-medium text-[var(--brand-accent)] mb-2">
                {demoSection.kicker}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0C1F2E] mb-2">
                {demoSection.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                {demoSection.subtitle}
              </p>
            </div>

            {submittedRef ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-[#F8FAFB] border border-[var(--brand-accent)]/30 rounded-xl p-6 sm:p-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle2 className="w-7 h-7 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[var(--brand-accent)]">
                      تم تسجيل طلب العرض التجريبي بنجاح
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#0C1F2E]">
                      رقم الطلب:{' '}
                      <span className="font-mono tabular-nums" dir="ltr">
                        {submittedRef}
                      </span>
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  شكراً لتواصلكم <strong className="text-[#0C1F2E]">{form.fullName}</strong> ({form.facilityName}). سيتواصل معكم مستشار الحلول الصحية في {content.brand.shortName} عبر الرقم{' '}
                  <span className="font-mono tabular-nums font-medium text-[#0C1F2E]" dir="ltr">
                    {form.phone}
                  </span>{' '}
                  لتأكيد موعد العرض وتجهيز النسخة التجريبية.
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-t border-b border-slate-200 text-sm mb-6">
                  <div>
                    <dt className="text-xs text-slate-500 mb-0.5">قطاع المنشأة</dt>
                    <dd className="font-medium text-[#0C1F2E]">
                      {selectedSector ? selectedSector.title : 'منشأة صحية'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500 mb-0.5">الوحدة ذات الأولوية</dt>
                    <dd className="font-medium text-[#0C1F2E]">
                      {selectedModule ? selectedModule.title : 'المنظومة الكاملة'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500 mb-0.5">أسلوب العرض</dt>
                    <dd className="font-medium text-[#0C1F2E]">{demoModeLabel}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500 mb-0.5">التاريخ والحجم</dt>
                    <dd className="font-medium text-[#0C1F2E] tabular-nums">
                      {form.preferredDate} · {form.branchesCount}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setForm((prev) => ({
                        ...prev,
                        fullName: '',
                        facilityName: '',
                        phone: '',
                        email: '',
                        notes: '',
                      }));
                    }}
                    className="min-h-[42px] px-5 py-2 text-sm font-medium text-white bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] rounded-lg transition-colors cursor-pointer"
                  >
                    إرسال طلب جديد
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="min-h-[42px] px-4 py-2 text-sm font-medium text-slate-700 hover:text-[#0C1F2E] border border-slate-200 bg-white rounded-lg transition-colors cursor-pointer"
                  >
                    تعديل البيانات
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Demo Mode Segmented Selector */}
                <div>
                  <label className="block text-sm font-medium text-[#0C1F2E] mb-2">
                    طريقة العرض المفضلة
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl">
                    {DEMO_MODES.map((mode) => {
                      const active = form.demoMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, demoMode: mode.id }))}
                          className={`min-h-[42px] px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] ${
                            active
                              ? 'bg-white text-[#0C1F2E] shadow-xs'
                              : 'text-slate-600 hover:text-[#0C1F2E]'
                          }`}
                        >
                          {mode.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-[#0C1F2E] mb-1.5">
                      اسم المسؤول <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                      placeholder="مثال: د. عبدالله القحطاني"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0C1F2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)] ${
                        errors.fullName ? 'border-rose-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="facilityName" className="block text-sm font-medium text-[#0C1F2E] mb-1.5">
                      اسم المنشأة الصحية <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="facilityName"
                      type="text"
                      required
                      value={form.facilityName}
                      onChange={(e) => setForm((prev) => ({ ...prev, facilityName: e.target.value }))}
                      placeholder="مثال: مجمع الرعاية التخصصي"
                      aria-invalid={Boolean(errors.facilityName)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0C1F2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)] ${
                        errors.facilityName ? 'border-rose-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.facilityName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.facilityName}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#0C1F2E] mb-1.5">
                      رقم الجوال <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={form.phone}
                      onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="055 000 0000"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-right rounded-lg border bg-white text-[#0C1F2E] placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)] ${
                        errors.phone ? 'border-rose-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#0C1F2E] mb-1.5">
                      البريد الإلكتروني للعمل (اختياري)
                    </label>
                    <input
                      id="email"
                      type="email"
                      dir="ltr"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="admin@clinic-name.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-right rounded-lg border bg-white text-[#0C1F2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)] ${
                        errors.email ? 'border-rose-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="sectorId" className="block text-sm font-medium text-[#0C1F2E] mb-1.5">
                      نوع المنشأة الصحية
                    </label>
                    <select
                      id="sectorId"
                      value={form.sectorId}
                      onChange={(e) => setForm((prev) => ({ ...prev, sectorId: e.target.value }))}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#0C1F2E] focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)]"
                    >
                      {sectors.map((sec) => (
                        <option key={sec.id} value={sec.id}>
                          {sec.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="moduleId" className="block text-sm font-medium text-[#0C1F2E] mb-1.5">
                      الوحدة أو الحل المطلوب
                    </label>
                    <select
                      id="moduleId"
                      value={form.moduleId}
                      onChange={(e) => setForm((prev) => ({ ...prev, moduleId: e.target.value }))}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#0C1F2E] focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)]"
                    >
                      {modules.map((mod) => (
                        <option key={mod.id} value={mod.id}>
                          {mod.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="preferredDate" className="block text-sm font-medium text-[#0C1F2E] mb-1.5">
                      التاريخ المفضل للعرض <span className="text-rose-700">*</span>
                    </label>
                    <input
                      id="preferredDate"
                      type="date"
                      min={getTodayIso()}
                      value={form.preferredDate}
                      onChange={(e) => setForm((prev) => ({ ...prev, preferredDate: e.target.value }))}
                      aria-invalid={Boolean(errors.preferredDate)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#0C1F2E] tabular-nums focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)] ${
                        errors.preferredDate ? 'border-rose-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.preferredDate && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.preferredDate}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="branchesCount" className="block text-sm font-medium text-[#0C1F2E] mb-1.5">
                      حجم المنشأة وعدد الفروع
                    </label>
                    <select
                      id="branchesCount"
                      value={form.branchesCount}
                      onChange={(e) => setForm((prev) => ({ ...prev, branchesCount: e.target.value }))}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#0C1F2E] focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)]"
                    >
                      {BRANCH_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="notes" className="block text-sm font-medium text-[#0C1F2E] mb-1.5">
                    متطلبات تقنية أو ملاحظات إضافية (اختياري)
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                    placeholder="مثال: نحتاج تطبيقاً بهوية المجمع مع ربط بأجهزة المختبر وترحيل بيانات المراجعين..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-[#0C1F2E] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)]"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="min-h-[46px] px-7 py-3 text-sm sm:text-base font-medium text-white bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] focus-visible:ring-offset-2"
                  >
                    إرسال طلب العرض التجريبي
                  </button>
                  <p className="text-xs text-slate-500">
                    {demoSection.privacyNote}
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* FAQ Accordion & Direct Contact Channels */}
          <div id="faq" className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[var(--brand-accent)] mb-2">
                {faqSection.kicker}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0C1F2E] mb-6">
                {faqSection.title}
              </h2>

              <div className="border-t border-slate-200 divide-y divide-slate-200">
                {faqs.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                        className="w-full min-h-[44px] flex items-center justify-between gap-4 text-right font-display text-base font-semibold text-[#0C1F2E] hover:text-[var(--brand-accent)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] rounded-sm"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-[var(--brand-accent)]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <p className="mt-3 text-sm text-slate-600 leading-relaxed pl-6">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Direct Contact Summary Card */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-[#0C1F2E]">
                {contact.cardTitle}
              </h3>
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block font-medium text-[#0C1F2E]">الرقم الموحد للمبيعات والشراكات</span>
                    <span className="font-mono tabular-nums text-slate-600" dir="ltr">
                      {contact.phone}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block font-medium text-[#0C1F2E]">ساعات العمل والدعم</span>
                    <span>{contact.hours}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block font-medium text-[#0C1F2E]">المقر الرئيسي للشركة</span>
                    <span>{contact.address}</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-[var(--brand-accent)] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block font-medium text-[#0C1F2E]">بريد الشراكات والتكامل التقني</span>
                    <span className="font-mono text-slate-600" dir="ltr">
                      {contact.email}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
