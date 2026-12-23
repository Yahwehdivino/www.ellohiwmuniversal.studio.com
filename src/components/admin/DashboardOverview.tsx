import { useState } from 'react';
import {
  Database,
  FilePlus2,
  FolderPlus,
  Globe,
  HeartPulse,
  ImagePlus,
} from 'lucide-react';
import { BRAND } from '../../config/brand';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { seedInitialDemoWorkspace } from '../../services/dataService';
import {
  AdminModuleId,
  CorporateDocument,
  CorporateProject,
  UserNotification,
} from '../../types';
import { BrandLogo } from '../ui/BrandLogo';

interface DashboardOverviewProps {
  projects: CorporateProject[];
  documents: CorporateDocument[];
  notifications: UserNotification[];
  servicesCount: number;
  loading: boolean;
  onNavigateModule: (id: AdminModuleId) => void;
  onReloadWorkspace: () => Promise<void>;
}

export function DashboardOverview({
  projects,
  documents,
  notifications,
  servicesCount,
  loading,
  onNavigateModule,
  onReloadWorkspace,
}: DashboardOverviewProps) {
  const { language, t } = useApp();
  const { profile, isDemoSession, isAdmin } = useAuth();
  const [seeding, setSeeding] = useState(false);
  const [seedFeedback, setSeedFeedback] = useState<string | null>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleSeedDemo = async () => {
    if (isDemoSession || !profile) return;
    setSeeding(true);
    setSeedFeedback(null);
    try {
      await seedInitialDemoWorkspace(profile.displayName);
      await onReloadWorkspace();
      setSeedFeedback(t('dash.seedDone'));
    } catch (error) {
      setSeedFeedback(error instanceof Error ? error.message : 'Error');
    } finally {
      setSeeding(false);
    }
  };

  const kpis = [
    { label: t('dash.kpi.projects'), value: projects.length, module: 'projects' as AdminModuleId },
    { label: t('dash.kpi.documents'), value: documents.length, module: 'documents' as AdminModuleId },
    { label: t('dash.kpi.services'), value: servicesCount, module: 'cms' as AdminModuleId },
    { label: t('dash.kpi.unread'), value: unreadCount, module: 'notifications' as AdminModuleId },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner with Official Logo Slot */}
      <section className="rounded-xl p-6 sm:p-8 surface-card-gold flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-4">
          <BrandLogo variant="full" showCorporation={false} />
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-[#061A40] dark:text-[#F7F4E8]">
              {t('dash.welcome')}, {profile?.displayName}
            </h2>
            <p className="text-sm text-[#2B3D5E] dark:text-[#C9CCD0]">
              {BRAND.fullName} · {BRAND.corporation} · {BRAND.slogan[language]}
            </p>
          </div>
        </div>

        {!isDemoSession && isAdmin && projects.length === 0 && (
          <div className="shrink-0 space-y-2">
            <button
              type="button"
              disabled={seeding}
              onClick={() => void handleSeedDemo()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#06489A] hover:bg-[#0874D5] disabled:opacity-60 text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/60 transition-corporate cursor-pointer whitespace-nowrap"
            >
              <Database className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
              <span>{seeding ? t('dash.seeding') : t('dash.seedDemo')}</span>
            </button>
            {seedFeedback && (
              <p className="text-xs text-[#487A35] dark:text-[#86C46D]">{seedFeedback}</p>
            )}
          </div>
        )}
      </section>

      {/* KPI Strip with Tabular Numerals */}
      <section aria-label="Indicadores">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {kpis.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigateModule(item.module)}
              className="text-left rounded-xl p-5 surface-card hover:border-[#D99A24]/60 transition-corporate space-y-2 cursor-pointer"
            >
              <p className="text-xs font-medium text-[#536480] dark:text-[#C9CCD0]">{item.label}</p>
              <p className="font-mono-tabular text-3xl font-semibold text-[#061A40] dark:text-[#F7F4E8]">
                {loading ? '—' : item.value}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Recent Projects Table + Quick Actions */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <section className="xl:col-span-8 rounded-xl surface-card overflow-hidden">
          <div className="px-6 py-4 border-b border-[#061A40]/12 dark:border-[#C9CCD0]/14 flex items-center justify-between gap-4">
            <h3 className="font-display text-base font-semibold text-[#061A40] dark:text-[#F7F4E8]">
              {t('dash.recentProjects')}
            </h3>
            <button
              type="button"
              onClick={() => onNavigateModule('projects')}
              className="text-xs font-medium text-[#06489A] dark:text-[#21A8F6] hover:underline cursor-pointer"
            >
              {language === 'es' ? 'Ver todos' : 'View all'}
            </button>
          </div>

          {loading ? (
            <div className="p-6 space-y-3">
              {[1, 2, 3].map((row) => (
                <div
                  key={row}
                  className="h-10 rounded-md bg-[#061A40]/6 dark:bg-white/5 animate-pulse"
                />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#536480] dark:text-[#C9CCD0]">
              {t('common.empty')}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#061A40]/10 dark:border-[#C9CCD0]/12 text-xs text-[#536480] dark:text-[#C9CCD0]">
                    <th className="py-3 px-6 font-medium">ID</th>
                    <th className="py-3 px-4 font-medium">
                      {language === 'es' ? 'Proyecto' : 'Project'}
                    </th>
                    <th className="py-3 px-4 font-medium">{t('common.division')}</th>
                    <th className="py-3 px-4 font-medium">{t('common.status')}</th>
                    <th className="py-3 px-6 font-medium text-right">
                      {language === 'es' ? 'Avance' : 'Progress'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#061A40]/8 dark:divide-[#C9CCD0]/10">
                  {projects.slice(0, 5).map((prj) => (
                    <tr
                      key={prj.id}
                      className="hover:bg-[#061A40]/4 dark:hover:bg-white/4 transition-corporate"
                    >
                      <td className="py-3 px-6 font-mono-tabular text-xs text-[#8A5510] dark:text-[#FFD86A] whitespace-nowrap">
                        {prj.code}
                      </td>
                      <td className="py-3 px-4 font-medium text-[#061A40] dark:text-[#F7F4E8]">
                        {prj.name}
                      </td>
                      <td className="py-3 px-4 text-xs text-[#2B3D5E] dark:text-[#C9CCD0]">
                        {prj.division}
                      </td>
                      <td className="py-3 px-4 text-xs text-[#2B3D5E] dark:text-[#C9CCD0] whitespace-nowrap">
                        {t(`status.${prj.status}`)}
                      </td>
                      <td className="py-3 px-6 font-mono-tabular text-xs text-right text-[#061A40] dark:text-[#F7F4E8]">
                        {prj.progress}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="xl:col-span-4 rounded-xl surface-card p-6 space-y-4">
          <h3 className="font-display text-base font-semibold text-[#061A40] dark:text-[#F7F4E8]">
            {t('dash.quickActions')}
          </h3>
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => onNavigateModule('wellness-ai')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#06489A] hover:bg-[#0874D5] border border-[#D99A24]/60 text-sm font-medium text-[#F7F4E8] transition-corporate cursor-pointer"
            >
              <HeartPulse className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
              <span>{t('dash.openWellnessAi')}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateModule('projects')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-[#061A40]/12 dark:border-[#C9CCD0]/15 hover:border-[#D99A24] text-sm font-medium text-[#061A40] dark:text-[#F7F4E8] transition-corporate cursor-pointer"
            >
              <FolderPlus className="w-4 h-4 text-[#06489A] dark:text-[#21A8F6]" aria-hidden="true" />
              <span>{t('dash.newProject')}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateModule('documents')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-[#061A40]/12 dark:border-[#C9CCD0]/15 hover:border-[#D99A24] text-sm font-medium text-[#061A40] dark:text-[#F7F4E8] transition-corporate cursor-pointer"
            >
              <FilePlus2 className="w-4 h-4 text-[#06489A] dark:text-[#21A8F6]" aria-hidden="true" />
              <span>{t('dash.newDocument')}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateModule('cms')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-[#061A40]/12 dark:border-[#C9CCD0]/15 hover:border-[#D99A24] text-sm font-medium text-[#061A40] dark:text-[#F7F4E8] transition-corporate cursor-pointer"
            >
              <Globe className="w-4 h-4 text-[#8A5510] dark:text-[#FFD86A]" aria-hidden="true" />
              <span>{t('dash.editCorporate')}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateModule('settings')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-[#061A40]/12 dark:border-[#C9CCD0]/15 hover:border-[#D99A24] text-sm font-medium text-[#061A40] dark:text-[#F7F4E8] transition-corporate cursor-pointer"
            >
              <ImagePlus className="w-4 h-4 text-[#8A5510] dark:text-[#FFD86A]" aria-hidden="true" />
              <span>{t('dash.configureLogo')}</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
