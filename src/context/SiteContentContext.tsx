import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_SITE_CONTENT, SiteContent } from '../data/medicalData';

export type EditorTab =
  | 'brand'
  | 'hero'
  | 'modules'
  | 'standards'
  | 'sectors'
  | 'faq_contact';

interface SiteContentContextValue {
  content: SiteContent;
  isEditMode: boolean;
  isDrawerOpen: boolean;
  activeTab: EditorTab;
  focusedItemId: string | null;
  setIsEditMode: (value: boolean) => void;
  setIsDrawerOpen: (value: boolean) => void;
  setActiveTab: (tab: EditorTab) => void;
  setFocusedItemId: (id: string | null) => void;
  openEditorFor: (tab: EditorTab, itemId?: string) => void;
  updateContent: (updater: (prev: SiteContent) => SiteContent) => void;
  resetToDefault: () => void;
  exportConfig: () => void;
  importConfig: (jsonText: string) => { ok: boolean; error?: string };
}

const STORAGE_KEY = 'alhadari_care_healthtech_v2';

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

function mergeWithDefaults(parsed: Partial<SiteContent>): SiteContent {
  return {
    brand: { ...DEFAULT_SITE_CONTENT.brand, ...parsed.brand },
    nav: { ...DEFAULT_SITE_CONTENT.nav, ...parsed.nav },
    hero: { ...DEFAULT_SITE_CONTENT.hero, ...parsed.hero },
    kpis: Array.isArray(parsed.kpis) ? parsed.kpis : DEFAULT_SITE_CONTENT.kpis,
    modulesSection: {
      ...DEFAULT_SITE_CONTENT.modulesSection,
      ...parsed.modulesSection,
    },
    modules: Array.isArray(parsed.modules)
      ? parsed.modules
      : DEFAULT_SITE_CONTENT.modules,
    standardsSection: {
      ...DEFAULT_SITE_CONTENT.standardsSection,
      ...parsed.standardsSection,
    },
    standards: Array.isArray(parsed.standards)
      ? parsed.standards
      : DEFAULT_SITE_CONTENT.standards,
    proofs: Array.isArray(parsed.proofs)
      ? parsed.proofs
      : DEFAULT_SITE_CONTENT.proofs,
    sectorsSection: {
      ...DEFAULT_SITE_CONTENT.sectorsSection,
      ...parsed.sectorsSection,
    },
    sectors: Array.isArray(parsed.sectors)
      ? parsed.sectors
      : DEFAULT_SITE_CONTENT.sectors,
    demoSection: {
      ...DEFAULT_SITE_CONTENT.demoSection,
      ...parsed.demoSection,
    },
    faqSection: { ...DEFAULT_SITE_CONTENT.faqSection, ...parsed.faqSection },
    faqs: Array.isArray(parsed.faqs) ? parsed.faqs : DEFAULT_SITE_CONTENT.faqs,
    contact: { ...DEFAULT_SITE_CONTENT.contact, ...parsed.contact },
  };
}

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return mergeWithDefaults(JSON.parse(saved) as Partial<SiteContent>);
      }
    } catch {
      // ignore storage read errors
    }
    return DEFAULT_SITE_CONTENT;
  });

  const [isEditMode, setIsEditMode] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<EditorTab>('brand');
  const [focusedItemId, setFocusedItemId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch {
      // ignore quota exceeded errors
    }
  }, [content]);

  useEffect(() => {
    document.documentElement.style.setProperty(
      '--brand-accent',
      content.brand.accentColor
    );
    document.documentElement.style.setProperty(
      '--brand-accent-hover',
      content.brand.accentHoverColor
    );
    document.title = `${content.brand.fullName} | تطبيق ومنظومة رقمية للمنشآت الصحية`;
  }, [content.brand.accentColor, content.brand.accentHoverColor, content.brand.fullName]);

  const updateContent = (updater: (prev: SiteContent) => SiteContent) => {
    setContent((prev) => updater(prev));
  };

  const openEditorFor = (tab: EditorTab, itemId?: string) => {
    setActiveTab(tab);
    setFocusedItemId(itemId ?? null);
    setIsEditMode(true);
    setIsDrawerOpen(true);
  };

  const resetToDefault = () => {
    setContent(DEFAULT_SITE_CONTENT);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const exportConfig = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'alhadari-care-site-config.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const importConfig = (jsonText: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<SiteContent>;
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'صيغة الملف غير صالحة.' };
      }
      setContent(mergeWithDefaults(parsed));
      return { ok: true };
    } catch {
      return { ok: false, error: 'تعذّر قراءة ملف JSON. تأكد من صحة الملف.' };
    }
  };

  return (
    <SiteContentContext.Provider
      value={{
        content,
        isEditMode,
        isDrawerOpen,
        activeTab,
        focusedItemId,
        setIsEditMode,
        setIsDrawerOpen,
        setActiveTab,
        setFocusedItemId,
        openEditorFor,
        updateContent,
        resetToDefault,
        exportConfig,
        importConfig,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent(): SiteContentContextValue {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used inside SiteContentProvider');
  }
  return ctx;
}
