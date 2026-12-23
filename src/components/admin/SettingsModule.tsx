import React, { useState } from 'react';
import { Check, Copy, Globe, RotateCcw, Upload } from 'lucide-react';
import { BRAND } from '../../config/brand';
import { ADMIN_MODULE_REGISTRY } from '../../config/modules';
import { useApp } from '../../context/AppContext';
import { BrandLogo } from '../ui/BrandLogo';

const MAX_LOGO_BYTES = 1_500_000;

export function SettingsModule() {
  const {
    language,
    setLanguage,
    theme,
    setTheme,
    highContrast,
    setHighContrast,
    brandAssets,
    setPrimaryLogo,
    setIconLogo,
    t,
  } = useApp();
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [copiedSq, setCopiedSq] = useState(false);
  const [copiedDomain, setCopiedDomain] = useState(false);

  const handleCopySquarespaceId = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.squarespaceProfileId);
      setCopiedSq(true);
      window.setTimeout(() => setCopiedSq(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleCopyDomain = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.officialDomain);
      setCopiedDomain(true);
      window.setTimeout(() => setCopiedDomain(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleFileLoad = (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'primary' | 'icon'
  ) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError(
        language === 'es'
          ? 'Seleccione un archivo de imagen oficial (PNG, SVG o WebP).'
          : 'Please select an official image file (PNG, SVG, or WebP).'
      );
      return;
    }

    if (file.size > MAX_LOGO_BYTES) {
      setUploadError(
        language === 'es'
          ? 'El archivo supera 1.5 MB. Optimice el peso manteniendo la calidad original.'
          : 'File exceeds 1.5 MB. Please optimize file size while preserving original quality.'
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        if (target === 'primary') {
          setPrimaryLogo(reader.result);
        } else {
          setIconLogo(reader.result);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* 1. Official Logo Integration (Preserving Original Proportions & Colors) */}
      <section className="rounded-xl p-6 surface-card-gold space-y-6">
        <div className="space-y-1">
          <h3 className="font-display text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8]">
            {language === 'es'
              ? 'Integración del logotipo oficial'
              : 'Official Logo Integration'}
          </h3>
          <p className="text-sm text-[#2B3D5E] dark:text-[#C9CCD0]">
            {language === 'es'
              ? 'Cargue el archivo oficial de JOURNEY ELLOHIWM® UNIVERSAL ESSENCE CORPORATION. Se conservarán intactos sus proporciones, colores y elementos originales en el encabezado, bienvenida, inicio de sesión, panel principal, menú lateral, pie de página e icono.'
              : 'Upload the official JOURNEY ELLOHIWM® UNIVERSAL ESSENCE CORPORATION logo file. Original proportions, colors, and visual elements are preserved verbatim across the header, welcome view, login screen, main panel, sidebar, footer, and app icon.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Primary Logo Upload */}
          <div className="space-y-3 pt-4 border-t border-[#061A40]/12 dark:border-[#C9CCD0]/14">
            <p className="text-xs font-medium text-[#8A5510] dark:text-[#FFD86A]">
              {language === 'es' ? 'Logotipo principal (PNG / SVG / WebP)' : 'Primary Logo (PNG / SVG / WebP)'}
            </p>
            <BrandLogo variant="full" showCorporation={false} />
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-xs font-medium cursor-pointer transition-corporate">
                <Upload className="w-3.5 h-3.5 text-[#FFD86A]" />
                <span>
                  {language === 'es' ? 'Cargar archivo oficial' : 'Load official file'}
                </span>
                <input
                  type="file"
                  accept="image/png,image/svg+xml,image/webp,image/jpeg"
                  onChange={(e) => handleFileLoad(e, 'primary')}
                  className="sr-only"
                />
              </label>
              {brandAssets.primaryLogoUrl &&
                brandAssets.primaryLogoUrl !== BRAND.officialLogoPath && (
                  <button
                    type="button"
                    onClick={() => setPrimaryLogo(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#061A40]/20 dark:border-[#C9CCD0]/22 text-xs cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>
                      {language === 'es'
                        ? 'Restaurar logotipo oficial'
                        : 'Restore official logo'}
                    </span>
                  </button>
                )}
            </div>
          </div>

          {/* Simplified App Icon Upload */}
          <div className="space-y-3 pt-4 border-t border-[#061A40]/12 dark:border-[#C9CCD0]/14">
            <p className="text-xs font-medium text-[#8A5510] dark:text-[#FFD86A]">
              {language === 'es'
                ? 'Versión simplificada (icono de aplicación y barra)'
                : 'Simplified Version (App Icon & Compact Bar)'}
            </p>
            <div className="flex items-center gap-4">
              <BrandLogo variant="icon" />
              <BrandLogo variant="compact" />
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#D99A24]/60 text-xs font-medium text-[#061A40] dark:text-[#FFD86A] hover:bg-[#D99A24]/10 cursor-pointer transition-corporate">
                <Upload className="w-3.5 h-3.5" />
                <span>
                  {language === 'es' ? 'Cargar icono simplificado' : 'Load simplified icon'}
                </span>
                <input
                  type="file"
                  accept="image/png,image/svg+xml,image/webp,image/jpeg"
                  onChange={(e) => handleFileLoad(e, 'icon')}
                  className="sr-only"
                />
              </label>
              {brandAssets.iconLogoUrl &&
                brandAssets.iconLogoUrl !== BRAND.officialLogoPath && (
                  <button
                    type="button"
                    onClick={() => setIconLogo(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#061A40]/20 dark:border-[#C9CCD0]/22 text-xs cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>
                      {language === 'es' ? 'Restaurar icono oficial' : 'Restore official icon'}
                    </span>
                  </button>
                )}
            </div>
          </div>
        </div>

        {uploadError && (
          <p role="alert" className="text-xs text-red-600 dark:text-red-300">
            {uploadError}
          </p>
        )}
      </section>

      {/* 2. Appearance & Language */}
      <section className="rounded-xl p-6 surface-card space-y-5">
        <h3 className="font-display text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8]">
          {language === 'es' ? 'Preferencias de interfaz' : 'Interface Preferences'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#536480] dark:text-[#C9CCD0]">
              {t('hero.controls.language')}
            </p>
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFECE0] dark:bg-[#041330] border border-[#061A40]/12 dark:border-[#C9CCD0]/15">
              <button
                type="button"
                onClick={() => setLanguage('es')}
                className={`px-4 py-2 text-xs font-medium rounded-md cursor-pointer ${
                  language === 'es'
                    ? 'bg-[#06489A] text-[#F7F4E8]'
                    : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
                }`}
              >
                Español
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-4 py-2 text-xs font-medium rounded-md cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#06489A] text-[#F7F4E8]'
                    : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
                }`}
              >
                English
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-[#536480] dark:text-[#C9CCD0]">
              {t('hero.controls.theme')}
            </p>
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFECE0] dark:bg-[#041330] border border-[#061A40]/12 dark:border-[#C9CCD0]/15">
              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`px-4 py-2 text-xs font-medium rounded-md cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-[#06489A] text-[#F7F4E8]'
                    : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
                }`}
              >
                {t('hero.controls.dark')}
              </button>
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`px-4 py-2 text-xs font-medium rounded-md cursor-pointer ${
                  theme === 'light'
                    ? 'bg-[#06489A] text-[#F7F4E8]'
                    : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
                }`}
              >
                {t('hero.controls.light')}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-[#536480] dark:text-[#C9CCD0]">
              {t('hero.controls.highContrast')}
            </p>
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFECE0] dark:bg-[#041330] border border-[#061A40]/12 dark:border-[#C9CCD0]/15">
              <button
                type="button"
                onClick={() => setHighContrast(false)}
                className={`px-4 py-2 text-xs font-medium rounded-md cursor-pointer ${
                  !highContrast
                    ? 'bg-[#06489A] text-[#F7F4E8]'
                    : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
                }`}
              >
                {language === 'es' ? 'Estándar' : 'Standard'}
              </button>
              <button
                type="button"
                onClick={() => setHighContrast(true)}
                className={`px-4 py-2 text-xs font-medium rounded-md cursor-pointer ${
                  highContrast
                    ? 'bg-[#FFE37D] text-[#000000]'
                    : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
                }`}
              >
                AAA
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Corporate Palette & Extensible Module Registry */}
      <section className="rounded-xl p-6 surface-card space-y-5">
        <div className="space-y-1">
          <h3 className="font-display text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8]">
            {language === 'es'
              ? 'Sistema de diseño y registro modular'
              : 'Design System & Module Registry'}
          </h3>
          <p className="text-xs text-[#536480] dark:text-[#C9CCD0]">
            {language === 'es'
              ? 'Paleta oficial activa y módulos declarados en el registro extensible de la plataforma.'
              : 'Active official palette tokens and modules registered in the extensible platform shell.'}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {Object.entries(BRAND.palette).map(([key, hex]) => (
            <div
              key={key}
              className="rounded-lg p-2.5 border border-[#061A40]/12 dark:border-[#C9CCD0]/14 space-y-2"
            >
              <div
                className="h-7 rounded border border-black/15"
                style={{ backgroundColor: hex }}
              />
              <p className="font-mono-tabular text-[11px] text-[#061A40] dark:text-[#F7F4E8]">
                {hex}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-[#061A40]/12 dark:border-[#C9CCD0]/14">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {ADMIN_MODULE_REGISTRY.map((mod) => (
              <div
                key={mod.id}
                className="flex items-center justify-between gap-2 py-2 px-3 rounded-lg border border-[#061A40]/10 dark:border-[#C9CCD0]/12"
              >
                <span className="font-medium text-[#061A40] dark:text-[#F7F4E8]">
                  {t(mod.labelKey)}
                </span>
                <span className="font-mono-tabular text-[#8A5510] dark:text-[#FFD86A]">
                  {mod.minRole}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Official Domain (www.ellohiwmuniversal.studio.com) & Squarespace Association */}
      <section className="rounded-xl p-6 surface-card-gold space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="font-display text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8] inline-flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#8A5510] dark:text-[#FFD86A]" aria-hidden="true" />
              <span>
                {language === 'es'
                  ? 'Dominio oficial (www.ellohiwmuniversal.studio.com) y Squarespace'
                  : 'Official Domain (www.ellohiwmuniversal.studio.com) & Squarespace'}
              </span>
            </h3>
            <p className="text-xs text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed">
              {language === 'es'
                ? 'Dominio web oficial e identificador de Squarespace registrados en el enlace canónico, OpenGraph, Schema.org, robots.txt y sitemap.xml.'
                : 'Official web domain and Squarespace profile identifier registered across canonical links, OpenGraph, Schema.org, robots.txt, and sitemap.xml.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg p-4 bg-[#EFECE0]/90 dark:bg-[#041330]/90 border border-[#061A40]/12 dark:border-[#D99A24]/30">
            <div className="space-y-0.5 min-w-0">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#536480] dark:text-[#98A9C4] block">
                {language === 'es' ? 'Dominio Web Oficial' : 'Official Web Domain'}
              </span>
              <code className="font-mono-tabular text-sm font-semibold text-[#061A40] dark:text-[#FFD86A] break-all">
                {BRAND.officialDomain}
              </code>
            </div>

            <button
              type="button"
              onClick={() => void handleCopyDomain()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#061A40]/18 dark:border-[#D99A24]/40 bg-[#FCFBF6] dark:bg-[#061A40] hover:border-[#D99A24] text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] transition-corporate cursor-pointer shrink-0 self-start sm:self-auto"
            >
              {copiedDomain ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#487A35] dark:text-[#86C46D]" aria-hidden="true" />
                  <span>{language === 'es' ? 'Copiado' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#8A5510] dark:text-[#FFD86A]" aria-hidden="true" />
                  <span>{language === 'es' ? 'Copiar' : 'Copy'}</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg p-4 bg-[#EFECE0]/90 dark:bg-[#041330]/90 border border-[#061A40]/12 dark:border-[#D99A24]/30">
            <div className="space-y-0.5 min-w-0">
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#536480] dark:text-[#98A9C4] block">
                {language === 'es' ? 'ID de Perfil Squarespace' : 'Squarespace Profile ID'}
              </span>
              <code className="font-mono-tabular text-sm font-semibold text-[#061A40] dark:text-[#FFD86A] break-all">
                {BRAND.squarespaceProfileId}
              </code>
            </div>

            <button
              type="button"
              onClick={() => void handleCopySquarespaceId()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#061A40]/18 dark:border-[#D99A24]/40 bg-[#FCFBF6] dark:bg-[#061A40] hover:border-[#D99A24] text-xs font-medium text-[#061A40] dark:text-[#F7F4E8] transition-corporate cursor-pointer shrink-0 self-start sm:self-auto"
            >
              {copiedSq ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#487A35] dark:text-[#86C46D]" aria-hidden="true" />
                  <span>{language === 'es' ? 'Copiado' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#8A5510] dark:text-[#FFD86A]" aria-hidden="true" />
                  <span>{language === 'es' ? 'Copiar ID' : 'Copy ID'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <ol className="space-y-2 text-xs text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed list-decimal list-inside">
          <li>
            {language === 'es'
              ? 'Publique la web desde el botón Publicar (Cloud Run) para activar el alojamiento oficial en la nube.'
              : 'Publish the website using the Publish button (Cloud Run) to activate official cloud hosting.'}
          </li>
          <li>
            {language === 'es'
              ? 'En Google Cloud Run > Custom Domains, agregue el dominio www.ellohiwmuniversal.studio.com (y opcionalmente ellohiwmuniversal.studio.com) para obtener los registros DNS CNAME, A/AAAA y TXT.'
              : 'In Google Cloud Run > Custom Domains, map www.ellohiwmuniversal.studio.com (and optionally ellohiwmuniversal.studio.com) to obtain the required CNAME, A/AAAA, and TXT DNS records.'}
          </li>
          <li>
            {language === 'es'
              ? 'En su proveedor de dominio (Squarespace Domains / registrador > DNS), añada dichos registros DNS para apuntar www.ellohiwmuniversal.studio.com directamente a su sitio publicado con HTTPS automático.'
              : 'In your domain registrar (Squarespace Domains / registrar > DNS), add those DNS records to point www.ellohiwmuniversal.studio.com directly to your published site with automatic HTTPS.'}
          </li>
          <li>
            {language === 'es'
              ? 'En Firebase Console > Authentication > Settings > Authorized domains, añada www.ellohiwmuniversal.studio.com (y ellohiwmuniversal.studio.com) para habilitar el acceso al Área privada desde su dominio.'
              : 'In Firebase Console > Authentication > Settings > Authorized domains, add www.ellohiwmuniversal.studio.com (and ellohiwmuniversal.studio.com) so Private Area sign-in works seamlessly on your custom domain.'}
          </li>
        </ol>
      </section>
    </div>
  );
}
