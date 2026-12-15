import { useSiteContent } from '../context/SiteContentContext';

export function Footer() {
  const { content, openEditorFor } = useSiteContent();
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#0C1F2E] text-slate-300 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-xl font-bold text-white inline-block mb-3"
            >
              {content.brand.fullName}
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {content.brand.footerSummary}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-3">
              روابط سريعة
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#modules" className="hover:text-white transition-colors">
                  {content.nav.modulesLabel}
                </a>
              </li>
              <li>
                <a href="#standards" className="hover:text-white transition-colors">
                  {content.nav.standardsLabel}
                </a>
              </li>
              <li>
                <a href="#sectors" className="hover:text-white transition-colors">
                  {content.nav.sectorsLabel}
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-white transition-colors">
                  {content.nav.ctaLabel}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white mb-3">
              معلومات التواصل
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>{content.contact.address}</li>
              <li>
                الهاتف الموحد:{' '}
                <span className="font-mono tabular-nums text-slate-200" dir="ltr">
                  {content.contact.phone}
                </span>
              </li>
              <li>
                البريد الإلكتروني:{' '}
                <span className="font-mono text-slate-200" dir="ltr">
                  {content.contact.email}
                </span>
              </li>
              <li>{content.contact.supportHoursShort}</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="tabular-nums">
            © {currentYear} {content.brand.fullName}. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-4">
            <span>{content.brand.licenseLabel}</span>
            <button
              type="button"
              onClick={() => openEditorFor('brand')}
              className="text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
            >
              تخصيص وتعديل المحتوى
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
