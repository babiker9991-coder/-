import { useState } from 'react';
import { Edit3, Menu, X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { content, isEditMode, openEditorFor } = useSiteContent();

  const navLinks = [
    { href: '#modules', label: content.nav.modulesLabel },
    { href: '#standards', label: content.nav.standardsLabel },
    { href: '#sectors', label: content.nav.sectorsLabel },
    { href: '#faq', label: content.nav.faqLabel },
    { href: '#contact', label: content.nav.contactLabel },
  ];

  const handleMobileNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8FAFB]/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-[#0C1F2E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] rounded-sm"
          >
            {content.brand.shortName}
          </a>
          {isEditMode && (
            <button
              type="button"
              onClick={() => openEditorFor('brand')}
              aria-label="تعديل الشعار والروابط"
              className="p-1.5 rounded-md bg-slate-200/80 text-[#0C1F2E] hover:bg-slate-300 transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Zone 2: 5 clean single-line text links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2 hover:text-[var(--brand-accent)] transition-colors duration-150 whitespace-nowrap shrink-0 relative after:content-[''] after:absolute after:inset-x-0 after:bottom-1 after:h-[1.5px] after:bg-[var(--brand-accent)] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center min-h-[40px] px-5 py-2 text-sm font-medium text-white bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] focus-visible:ring-offset-2 cursor-pointer"
          >
            {content.nav.ctaLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 bg-white text-[#0C1F2E] hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-accent)] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-2">
          <nav aria-label="قائمة الجوال" className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNavClick}
                className="min-h-[44px] flex items-center text-sm font-medium text-slate-700 hover:text-[var(--brand-accent)] border-b border-slate-100 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="w-full min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] rounded-lg transition-colors cursor-pointer"
            >
              {content.nav.ctaLabel}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
