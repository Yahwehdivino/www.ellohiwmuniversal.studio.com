import React, { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { CORPORATE_DIVISIONS } from '../../config/demoData';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { createProject, deleteProject, updateProject } from '../../services/dataService';
import { CorporateProject, ProjectStatus } from '../../types';
import { Modal } from '../ui/Modal';

interface ProjectsModuleProps {
  projects: CorporateProject[];
  setProjects: React.Dispatch<React.SetStateAction<CorporateProject[]>>;
  onReload: () => Promise<void>;
}

const STATUS_OPTIONS: ProjectStatus[] = ['planning', 'active', 'review', 'completed'];

export function ProjectsModule({ projects, setProjects, onReload }: ProjectsModuleProps) {
  const { language, t } = useApp();
  const { profile, isDemoSession, isAdmin } = useAuth();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ProjectStatus>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CorporateProject | null>(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [division, setDivision] = useState(CORPORATE_DIVISIONS[0].nameEs);
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<ProjectStatus>('planning');
  const [progress, setProgress] = useState(0);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.division.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [projects, search, statusFilter]);

  const openCreate = () => {
    setEditing(null);
    setName('');
    setCode(`UEC-${String(projects.length + 1).padStart(3, '0')}`);
    setDivision(CORPORATE_DIVISIONS[0].nameEs);
    setDescription('');
    setStatus('planning');
    setProgress(10);
    setErrorMsg(null);
    setModalOpen(true);
  };

  const openEdit = (prj: CorporateProject) => {
    setEditing(prj);
    setName(prj.name);
    setCode(prj.code);
    setDivision(prj.division);
    setDescription(prj.description);
    setStatus(prj.status);
    setProgress(prj.progress);
    setErrorMsg(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) {
      setErrorMsg(
        language === 'es'
          ? 'Complete el nombre y la descripción del proyecto.'
          : 'Please complete the project name and description.'
      );
      return;
    }

    setSaving(true);
    setErrorMsg(null);
    try {
      if (isDemoSession) {
        if (editing) {
          setProjects((prev) =>
            prev.map((item) =>
              item.id === editing.id
                ? { ...item, name, code, division, description, status, progress }
                : item
            )
          );
        } else {
          setProjects((prev) => [
            {
              id: `local-${Date.now()}`,
              name,
              code: code.toUpperCase(),
              division,
              description,
              status,
              progress,
              ownerId: profile?.uid || 'demo-admin',
              ownerName: profile?.displayName || 'Demo',
              isDemo: true,
            },
            ...prev,
          ]);
        }
      } else {
        if (editing) {
          await updateProject(editing.id, {
            name,
            code,
            division,
            description,
            status,
            progress,
          });
        } else {
          await createProject({
            name,
            code,
            division,
            description,
            status,
            progress,
            ownerName: profile?.displayName || 'Usuario',
          });
        }
        await onReload();
      }
      setModalOpen(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error saving project');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (prj: CorporateProject) => {
    if (isDemoSession) {
      setProjects((prev) => prev.filter((item) => item.id !== prj.id));
      return;
    }
    await deleteProject(prj.id);
    await onReload();
  };

  const inputClass =
    'w-full rounded-lg px-3.5 py-2 text-sm bg-[#FCFBF6] dark:bg-[#041330] text-[#061A40] dark:text-[#F7F4E8] border border-[#061A40]/20 dark:border-[#C9CCD0]/22 focus:border-[#0874D5] focus:outline-none';

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#536480] dark:text-[#C9CCD0]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('common.search')}
              aria-label={t('common.search')}
              className={`${inputClass} pl-10`}
            />
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFECE0] dark:bg-[#0A2352] border border-[#061A40]/12 dark:border-[#C9CCD0]/15 overflow-x-auto"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={statusFilter === 'all'}
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-[#06489A] text-[#F7F4E8]'
                  : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
              }`}
            >
              {t('common.all')}
            </button>
            {STATUS_OPTIONS.map((st) => (
              <button
                key={st}
                type="button"
                role="tab"
                aria-selected={statusFilter === st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#06489A] text-[#F7F4E8]'
                    : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
                }`}
              >
                {t(`status.${st}`)}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/60 transition-corporate whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4 text-[#FFD86A]" aria-hidden="true" />
          <span>{t('dash.newProject')}</span>
        </button>
      </div>

      {/* Table */}
      <div className="rounded-xl surface-card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm text-[#536480] dark:text-[#C9CCD0]">{t('common.empty')}</p>
            <button
              type="button"
              onClick={openCreate}
              className="px-4 py-2 rounded-lg border border-[#D99A24]/50 text-xs font-medium text-[#8A5510] dark:text-[#FFD86A] cursor-pointer"
            >
              {t('dash.newProject')}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#061A40]/12 dark:border-[#C9CCD0]/14 text-xs text-[#536480] dark:text-[#C9CCD0]">
                  <th className="py-3.5 px-5 font-medium">ID</th>
                  <th className="py-3.5 px-4 font-medium">
                    {language === 'es' ? 'Nombre y detalle' : 'Name & Summary'}
                  </th>
                  <th className="py-3.5 px-4 font-medium">{t('common.division')}</th>
                  <th className="py-3.5 px-4 font-medium">{t('common.status')}</th>
                  <th className="py-3.5 px-4 font-medium text-right">
                    {language === 'es' ? 'Avance' : 'Progress'}
                  </th>
                  <th className="py-3.5 px-5 font-medium text-right">{t('common.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#061A40]/8 dark:divide-[#C9CCD0]/10">
                {filtered.map((prj) => {
                  const locked = prj.status === 'completed' && !isAdmin;
                  return (
                    <tr
                      key={prj.id}
                      className="hover:bg-[#061A40]/4 dark:hover:bg-white/4 transition-corporate"
                    >
                      <td className="py-3.5 px-5 font-mono-tabular text-xs text-[#8A5510] dark:text-[#FFD86A] whitespace-nowrap">
                        {prj.code}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-medium text-[#061A40] dark:text-[#F7F4E8]">{prj.name}</p>
                        <p className="text-xs text-[#536480] dark:text-[#C9CCD0] line-clamp-1 mt-0.5">
                          {prj.description}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#2B3D5E] dark:text-[#C9CCD0]">
                        {prj.division}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#061A40] dark:text-[#F7F4E8] whitespace-nowrap">
                        {t(`status.${prj.status}`)}
                      </td>
                      <td className="py-3.5 px-4 font-mono-tabular text-xs text-right text-[#061A40] dark:text-[#F7F4E8]">
                        {prj.progress}%
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            disabled={locked}
                            onClick={() => openEdit(prj)}
                            aria-label={t('common.edit')}
                            className="p-2 rounded-md text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#06489A] dark:hover:text-[#FFD86A] disabled:opacity-40 cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDelete(prj)}
                            aria-label={t('common.delete')}
                            className="p-2 rounded-md text-[#536480] hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={
          editing
            ? language === 'es'
              ? 'Editar proyecto'
              : 'Edit project'
            : t('dash.newProject')
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="prj-name" className="block text-xs font-medium mb-1">
                {language === 'es' ? 'Nombre del proyecto' : 'Project name'} *
              </label>
              <input
                id="prj-name"
                type="text"
                required
                maxLength={140}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="prj-code" className="block text-xs font-medium mb-1">
                {language === 'es' ? 'Código' : 'Code'} *
              </label>
              <input
                id="prj-code"
                type="text"
                required
                maxLength={32}
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                className={`${inputClass} font-mono-tabular`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="prj-division" className="block text-xs font-medium mb-1">
                {t('common.division')}
              </label>
              <select
                id="prj-division"
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                className={inputClass}
              >
                {CORPORATE_DIVISIONS.map((d) => (
                  <option key={d.id} value={d.nameEs}>
                    {language === 'es' ? d.nameEs : d.nameEn}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="prj-status" className="block text-xs font-medium mb-1">
                {t('common.status')}
              </label>
              <select
                id="prj-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                className={inputClass}
              >
                {STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {t(`status.${st}`)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="prj-progress" className="block text-xs font-medium mb-1">
              {language === 'es' ? 'Porcentaje de avance' : 'Completion progress'}:{' '}
              <span className="font-mono-tabular">{progress}%</span>
            </label>
            <input
              id="prj-progress"
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="w-full accent-[#0874D5]"
            />
          </div>

          <div>
            <label htmlFor="prj-desc" className="block text-xs font-medium mb-1">
              {language === 'es' ? 'Descripción' : 'Description'} *
            </label>
            <textarea
              id="prj-desc"
              rows={4}
              required
              maxLength={1000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputClass}
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs text-red-600 dark:text-red-300">
              {errorMsg}
            </p>
          )}

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-lg border border-[#061A40]/20 dark:border-[#C9CCD0]/22 text-sm cursor-pointer"
            >
              {t('common.cancel')}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/60 cursor-pointer"
            >
              {saving ? t('common.saving') : t('common.save')}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
