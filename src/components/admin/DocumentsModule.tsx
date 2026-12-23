import React, { useMemo, useState } from 'react';
import { ExternalLink, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  createDocumentRecord,
  deleteDocumentRecord,
  updateDocumentRecord,
} from '../../services/dataService';
import { CorporateDocument, DocumentAccessLevel, DocumentCategory } from '../../types';
import { Modal } from '../ui/Modal';

interface DocumentsModuleProps {
  documents: CorporateDocument[];
  setDocuments: React.Dispatch<React.SetStateAction<CorporateDocument[]>>;
  onReload: () => Promise<void>;
}

const CATEGORIES: DocumentCategory[] = ['governance', 'technical', 'branding', 'legal'];
const ACCESS_LEVELS: DocumentAccessLevel[] = ['public', 'internal', 'confidential'];

export function DocumentsModule({ documents, setDocuments, onReload }: DocumentsModuleProps) {
  const { language, t } = useApp();
  const { profile, isDemoSession } = useAuth();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | DocumentCategory>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CorporateDocument | null>(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<DocumentCategory>('governance');
  const [summary, setSummary] = useState('');
  const [referenceUrl, setReferenceUrl] = useState('');
  const [version, setVersion] = useState('1.0');
  const [accessLevel, setAccessLevel] = useState<DocumentAccessLevel>('internal');

  const filtered = useMemo(() => {
    return documents.filter((d) => {
      const matchesCat = categoryFilter === 'all' || d.category === categoryFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q) ||
        d.version.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [documents, search, categoryFilter]);

  const openCreate = () => {
    setEditing(null);
    setTitle('');
    setCategory('governance');
    setSummary('');
    setReferenceUrl('');
    setVersion('1.0');
    setAccessLevel('internal');
    setErrorMsg(null);
    setModalOpen(true);
  };

  const openEdit = (docItem: CorporateDocument) => {
    setEditing(docItem);
    setTitle(docItem.title);
    setCategory(docItem.category);
    setSummary(docItem.summary);
    setReferenceUrl(docItem.referenceUrl);
    setVersion(docItem.version);
    setAccessLevel(docItem.accessLevel);
    setErrorMsg(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) {
      setErrorMsg(
        language === 'es'
          ? 'Indique título y resumen del documento.'
          : 'Please provide document title and summary.'
      );
      return;
    }

    if (referenceUrl.trim() && !/^https?:\/\//i.test(referenceUrl.trim())) {
      setErrorMsg(
        language === 'es'
          ? 'La URL de referencia debe comenzar por https:// o http://.'
          : 'Reference URL must start with https:// or http://.'
      );
      return;
    }

    setSaving(true);
    setErrorMsg(null);
    try {
      if (isDemoSession) {
        if (editing) {
          setDocuments((prev) =>
            prev.map((item) =>
              item.id === editing.id
                ? { ...item, title, category, summary, referenceUrl, version, accessLevel }
                : item
            )
          );
        } else {
          setDocuments((prev) => [
            {
              id: `local-doc-${Date.now()}`,
              title,
              category,
              summary,
              referenceUrl,
              version,
              accessLevel,
              ownerId: profile?.uid || 'demo-admin',
              ownerName: profile?.displayName || 'Demo',
              isDemo: true,
            },
            ...prev,
          ]);
        }
      } else {
        if (editing) {
          await updateDocumentRecord(editing.id, {
            title,
            category,
            summary,
            referenceUrl,
            version,
            accessLevel,
          });
        } else {
          await createDocumentRecord({
            title,
            category,
            summary,
            referenceUrl,
            version,
            accessLevel,
            ownerName: profile?.displayName || 'Usuario',
          });
        }
        await onReload();
      }
      setModalOpen(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error saving document');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (docItem: CorporateDocument) => {
    if (isDemoSession) {
      setDocuments((prev) => prev.filter((item) => item.id !== docItem.id));
      return;
    }
    await deleteDocumentRecord(docItem.id);
    await onReload();
  };

  const inputClass =
    'w-full rounded-lg px-3.5 py-2 text-sm bg-[#FCFBF6] dark:bg-[#041330] text-[#061A40] dark:text-[#F7F4E8] border border-[#061A40]/20 dark:border-[#C9CCD0]/22 focus:border-[#0874D5] focus:outline-none';

  return (
    <div className="space-y-6">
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
              aria-selected={categoryFilter === 'all'}
              onClick={() => setCategoryFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                categoryFilter === 'all'
                  ? 'bg-[#06489A] text-[#F7F4E8]'
                  : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
              }`}
            >
              {t('common.all')}
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={categoryFilter === cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#06489A] text-[#F7F4E8]'
                    : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
                }`}
              >
                {t(`doc.cat.${cat}`)}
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
          <span>{t('dash.newDocument')}</span>
        </button>
      </div>

      <div className="rounded-xl surface-card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm text-[#536480] dark:text-[#C9CCD0]">{t('common.empty')}</p>
            <button
              type="button"
              onClick={openCreate}
              className="px-4 py-2 rounded-lg border border-[#D99A24]/50 text-xs font-medium text-[#8A5510] dark:text-[#FFD86A] cursor-pointer"
            >
              {t('dash.newDocument')}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#061A40]/12 dark:border-[#C9CCD0]/14 text-xs text-[#536480] dark:text-[#C9CCD0]">
                  <th className="py-3.5 px-5 font-medium">
                    {language === 'es' ? 'Documento' : 'Document'}
                  </th>
                  <th className="py-3.5 px-4 font-medium">
                    {language === 'es' ? 'Categoría' : 'Category'}
                  </th>
                  <th className="py-3.5 px-4 font-medium">
                    {language === 'es' ? 'Acceso' : 'Access'}
                  </th>
                  <th className="py-3.5 px-4 font-medium">
                    {language === 'es' ? 'Versión' : 'Version'}
                  </th>
                  <th className="py-3.5 px-5 font-medium text-right">{t('common.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#061A40]/8 dark:divide-[#C9CCD0]/10">
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-[#061A40]/4 dark:hover:bg-white/4 transition-corporate"
                  >
                    <td className="py-3.5 px-5">
                      <p className="font-medium text-[#061A40] dark:text-[#F7F4E8]">{item.title}</p>
                      <p className="text-xs text-[#536480] dark:text-[#C9CCD0] line-clamp-1 mt-0.5">
                        {item.summary}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#2B3D5E] dark:text-[#C9CCD0] whitespace-nowrap">
                      {t(`doc.cat.${item.category}`)}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#8A5510] dark:text-[#FFD86A] whitespace-nowrap">
                      {t(`doc.acc.${item.accessLevel}`)}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular text-xs text-[#2B3D5E] dark:text-[#C9CCD0] whitespace-nowrap">
                      {item.version}
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        {item.referenceUrl && (
                          <a
                            href={item.referenceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={language === 'es' ? 'Abrir enlace' : 'Open link'}
                            className="p-2 rounded-md text-[#06489A] dark:text-[#21A8F6] hover:bg-[#06489A]/10"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
                          aria-label={t('common.edit')}
                          className="p-2 rounded-md text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#06489A] dark:hover:text-[#FFD86A] cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDelete(item)}
                          aria-label={t('common.delete')}
                          className="p-2 rounded-md text-[#536480] hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={
          editing
            ? language === 'es'
              ? 'Editar documento'
              : 'Edit document'
            : t('dash.newDocument')
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="doc-title" className="block text-xs font-medium mb-1">
              {language === 'es' ? 'Título' : 'Title'} *
            </label>
            <input
              id="doc-title"
              type="text"
              required
              maxLength={160}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="doc-category" className="block text-xs font-medium mb-1">
                {language === 'es' ? 'Categoría' : 'Category'}
              </label>
              <select
                id="doc-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as DocumentCategory)}
                className={inputClass}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {t(`doc.cat.${cat}`)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="doc-access" className="block text-xs font-medium mb-1">
                {language === 'es' ? 'Nivel de acceso' : 'Access level'}
              </label>
              <select
                id="doc-access"
                value={accessLevel}
                onChange={(e) => setAccessLevel(e.target.value as DocumentAccessLevel)}
                className={inputClass}
              >
                {ACCESS_LEVELS.map((acc) => (
                  <option key={acc} value={acc}>
                    {t(`doc.acc.${acc}`)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="doc-version" className="block text-xs font-medium mb-1">
                {language === 'es' ? 'Versión' : 'Version'}
              </label>
              <input
                id="doc-version"
                type="text"
                maxLength={24}
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                className={`${inputClass} font-mono-tabular`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="doc-url" className="block text-xs font-medium mb-1">
              {language === 'es' ? 'Enlace seguro de referencia (opcional)' : 'Secure reference URL (optional)'}
            </label>
            <input
              id="doc-url"
              type="url"
              maxLength={500}
              placeholder="https://..."
              value={referenceUrl}
              onChange={(e) => setReferenceUrl(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="doc-summary" className="block text-xs font-medium mb-1">
              {language === 'es' ? 'Resumen ejecutivo' : 'Executive summary'} *
            </label>
            <textarea
              id="doc-summary"
              rows={4}
              required
              maxLength={800}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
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
