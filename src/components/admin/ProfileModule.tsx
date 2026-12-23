import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { updateOwnProfile } from '../../services/dataService';
import { Language } from '../../types';

export function ProfileModule() {
  const { language, setLanguage, t } = useApp();
  const { profile, isDemoSession, updateLocalProfile, signOutSession } = useAuth();

  const [displayName, setDisplayName] = useState(profile?.displayName || '');
  const [department, setDepartment] = useState(profile?.department || '');
  const [prefLang, setPrefLang] = useState<Language>(profile?.language || language);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!profile) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      if (!isDemoSession) {
        await updateOwnProfile(profile.uid, {
          displayName,
          department,
          language: prefLang,
        });
      }
      updateLocalProfile({ ...profile, displayName, department, language: prefLang });
      setLanguage(prefLang);
      setSaved(true);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full rounded-lg px-3.5 py-2 text-sm bg-[#FCFBF6] dark:bg-[#041330] text-[#061A40] dark:text-[#F7F4E8] border border-[#061A40]/20 dark:border-[#C9CCD0]/22 focus:border-[#0874D5] focus:outline-none';

  return (
    <div className="max-w-2xl space-y-6">
      <section className="rounded-xl p-6 surface-card-gold space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#061A40]/10 dark:border-[#C9CCD0]/12">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#061A40] dark:text-[#F7F4E8]">
              {profile.displayName}
            </h3>
            <p className="text-xs font-mono-tabular text-[#536480] dark:text-[#C9CCD0]">
              {profile.email}
            </p>
          </div>
          <div className="text-right text-xs">
            <p className="font-medium text-[#8A5510] dark:text-[#FFD86A]">
              {t(`admin.role.${profile.role}`)}
            </p>
            <p className="text-[#536480] dark:text-[#C9CCD0]">
              {isDemoSession
                ? language === 'es'
                  ? 'Sesión demostrativa'
                  : 'Demo session'
                : 'Firebase Auth'}
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label htmlFor="prof-name" className="block text-xs font-medium mb-1">
              {language === 'es' ? 'Nombre visible' : 'Display name'}
            </label>
            <input
              id="prof-name"
              type="text"
              required
              maxLength={120}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="prof-dept" className="block text-xs font-medium mb-1">
                {language === 'es' ? 'Departamento / División' : 'Department / Division'}
              </label>
              <input
                id="prof-dept"
                type="text"
                maxLength={100}
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="prof-lang" className="block text-xs font-medium mb-1">
                {t('hero.controls.language')}
              </label>
              <select
                id="prof-lang"
                value={prefLang}
                onChange={(e) => setPrefLang(e.target.value as Language)}
                className={inputClass}
              >
                <option value="es">Español</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => void signOutSession()}
              className="px-4 py-2 rounded-lg border border-red-500/35 text-xs font-medium text-red-700 dark:text-red-300 hover:bg-red-500/10 cursor-pointer"
            >
              {t('admin.signOut')}
            </button>

            <div className="flex items-center gap-3">
              {saved && (
                <span className="inline-flex items-center gap-1 text-xs text-[#487A35] dark:text-[#86C46D]">
                  <Check className="w-4 h-4" />
                  {t('common.saved')}
                </span>
              )}
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/60 cursor-pointer"
              >
                {saving ? t('common.saving') : t('common.save')}
              </button>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}
