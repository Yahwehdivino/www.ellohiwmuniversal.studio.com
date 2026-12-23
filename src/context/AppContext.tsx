import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { BRAND, STORAGE_KEYS } from '../config/brand';
import { DEMO_ABOUT_CONTENT, DEMO_SERVICES } from '../config/demoData';
import { TRANSLATIONS } from '../config/i18n';
import { fetchCorporateAbout, fetchServices } from '../services/dataService';
import {
  AdminModuleId,
  AppView,
  Backdrop3DSettings,
  BrandAssets,
  CorporateAboutContent,
  CorporateService,
  Language,
  ThemeMode,
} from '../types';

export const DEFAULT_BACKDROP_3D: Backdrop3DSettings = {
  rotationMode: 'harmonic',
  speedMultiplier: 1,
  rotationDirection: 1,
  depthExpansion: 0.35,
  tiltIntensity: 0.65,
};

interface AppContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  toggleHighContrast: () => void;
  view: AppView;
  setView: (view: AppView) => void;
  activeModule: AdminModuleId;
  setActiveModule: (moduleId: AdminModuleId) => void;
  brandAssets: BrandAssets;
  setPrimaryLogo: (dataUrl: string | null) => void;
  setIconLogo: (dataUrl: string | null) => void;
  aboutContent: CorporateAboutContent;
  setAboutContent: React.Dispatch<React.SetStateAction<CorporateAboutContent>>;
  publicServices: CorporateService[];
  setPublicServices: React.Dispatch<React.SetStateAction<CorporateService[]>>;
  backdrop3D: Backdrop3DSettings;
  updateBackdrop3D: (patch: Partial<Backdrop3DSettings>) => void;
  resetBackdrop3D: () => void;
  refreshPublicData: () => Promise<void>;
  t: (key: string) => string;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function safeReadStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeWriteStorage(key: string, value: string | null) {
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Storage quota or restricted iframe fallback
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = safeReadStorage(STORAGE_KEYS.language);
    return saved === 'en' ? 'en' : 'es';
  });

  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = safeReadStorage(STORAGE_KEYS.theme);
    if (saved === 'light' || saved === 'dark' || saved === 'kai') return saved;
    return 'kai'; // KAI theme as default entry layer for company information
  });

  const [highContrast, setHighContrastState] = useState<boolean>(() => {
    const saved = safeReadStorage(STORAGE_KEYS.highContrast);
    if (saved === 'true') return true;
    if (saved === 'false') return false;
    try {
      return window.matchMedia('(prefers-contrast: more)').matches;
    } catch {
      return false;
    }
  });

  const [view, setView] = useState<AppView>('public');
  const [activeModule, setActiveModule] = useState<AdminModuleId>('dashboard');

  const [brandAssets, setBrandAssets] = useState<BrandAssets>(() => ({
    primaryLogoUrl: safeReadStorage(STORAGE_KEYS.primaryLogo) || BRAND.officialLogoPath,
    iconLogoUrl: safeReadStorage(STORAGE_KEYS.iconLogo) || BRAND.officialLogoPath,
  }));

  const [aboutContent, setAboutContent] = useState<CorporateAboutContent>(DEMO_ABOUT_CONTENT);
  const [publicServices, setPublicServices] = useState<CorporateService[]>(DEMO_SERVICES);
  const [backdrop3D, setBackdrop3D] = useState<Backdrop3DSettings>(DEFAULT_BACKDROP_3D);

  // Sync HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = language;
    safeWriteStorage(STORAGE_KEYS.language, language);
  }, [language]);

  // Sync Tailwind v4 .dark class on <html> and browser theme-color meta
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark' || theme === 'kai') {
      root.classList.add('dark');
      root.dataset.theme = theme;
    } else {
      root.classList.remove('dark');
      root.dataset.theme = 'light';
    }
    safeWriteStorage(STORAGE_KEYS.theme, theme);

    const themeMeta = document.querySelector<HTMLMetaElement>("meta[name='theme-color']");
    if (themeMeta) {
      themeMeta.content = highContrast
        ? theme === 'dark' || theme === 'kai'
          ? '#000000'
          : '#FFFFFF'
        : theme === 'kai'
          ? '#022018'
          : theme === 'dark'
            ? '#061A40'
            : '#F7F4E8';
    }
  }, [theme, highContrast]);

  // Sync universal accessibility high-contrast mode on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('high-contrast', highContrast);
    root.dataset.contrast = highContrast ? 'high' : 'normal';
    safeWriteStorage(STORAGE_KEYS.highContrast, String(highContrast));
  }, [highContrast]);

  // Keep canonical link and OpenGraph URL aligned with official web domain (www.ellohiwmuniversal.studio.com)
  useEffect(() => {
    const cleanPath = window.location.pathname === '/' ? '/' : window.location.pathname;
    const canonicalUrl = `${BRAND.officialUrl}${cleanPath}`;
    let canonical = document.querySelector<HTMLLinkElement>("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>("meta[property='og:url']");
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  // Keep browser favicon aligned with active official icon
  useEffect(() => {
    const iconHref = brandAssets.iconLogoUrl || BRAND.officialLogoPath;
    let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = iconHref;
  }, [brandAssets.iconLogoUrl]);

  const refreshPublicData = useCallback(async () => {
    try {
      const [about, services] = await Promise.all([
        fetchCorporateAbout().catch(() => null),
        fetchServices().catch(() => []),
      ]);
      if (about) {
        setAboutContent(about);
      }
      if (services && services.length > 0) {
        setPublicServices(services);
      }
    } catch {
      // Keep clearly labeled demo defaults when database is not yet populated
    }
  }, []);

  useEffect(() => {
    void refreshPublicData();
  }, [refreshPublicData]);

  const setLanguage = useCallback((lang: Language) => setLanguageState(lang), []);
  const setTheme = useCallback((mode: ThemeMode) => setThemeState(mode), []);
  const toggleTheme = useCallback(
    () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark')),
    []
  );
  const setHighContrast = useCallback((enabled: boolean) => setHighContrastState(enabled), []);
  const toggleHighContrast = useCallback(
    () => setHighContrastState((prev) => !prev),
    []
  );

  const setPrimaryLogo = useCallback((dataUrl: string | null) => {
    safeWriteStorage(STORAGE_KEYS.primaryLogo, dataUrl);
    setBrandAssets((prev) => ({
      ...prev,
      primaryLogoUrl: dataUrl || BRAND.officialLogoPath,
    }));
  }, []);

  const setIconLogo = useCallback((dataUrl: string | null) => {
    safeWriteStorage(STORAGE_KEYS.iconLogo, dataUrl);
    setBrandAssets((prev) => ({
      ...prev,
      iconLogoUrl: dataUrl || BRAND.officialLogoPath,
    }));
  }, []);

  const updateBackdrop3D = useCallback((patch: Partial<Backdrop3DSettings>) => {
    setBackdrop3D((prev) => ({
      ...prev,
      ...patch,
      speedMultiplier:
        typeof patch.speedMultiplier === 'number'
          ? Math.min(2.5, Math.max(0.25, patch.speedMultiplier))
          : prev.speedMultiplier,
      depthExpansion:
        typeof patch.depthExpansion === 'number'
          ? Math.min(1, Math.max(0, patch.depthExpansion))
          : prev.depthExpansion,
      tiltIntensity:
        typeof patch.tiltIntensity === 'number'
          ? Math.min(1, Math.max(0, patch.tiltIntensity))
          : prev.tiltIntensity,
    }));
  }, []);

  const resetBackdrop3D = useCallback(() => {
    setBackdrop3D(DEFAULT_BACKDROP_3D);
  }, []);

  const t = useCallback(
    (key: string) => TRANSLATIONS[language][key] ?? key,
    [language]
  );

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        setTheme,
        toggleTheme,
        highContrast,
        setHighContrast,
        toggleHighContrast,
        view,
        setView,
        activeModule,
        setActiveModule,
        brandAssets,
        setPrimaryLogo,
        setIconLogo,
        aboutContent,
        setAboutContent,
        publicServices,
        setPublicServices,
        backdrop3D,
        updateBackdrop3D,
        resetBackdrop3D,
        refreshPublicData,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
