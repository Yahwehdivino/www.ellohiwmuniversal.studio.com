import React, { useState } from 'react';
import { Check, Pencil, Plus, Trash2 } from 'lucide-react';
import { CORPORATE_DIVISIONS } from '../../config/demoData';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  createService,
  deleteContactInquiry,
  deleteService,
  saveCorporateAbout,
  updateContactInquiryStatus,
  updateService,
} from '../../services/dataService';
import { ContactInquiry, CorporateService, InquiryStatus } from '../../types';
import { Modal } from '../ui/Modal';

interface CmsAndInboxModuleProps {
  inquiries: ContactInquiry[];
  setInquiries: React.Dispatch<React.SetStateAction<ContactInquiry[]>>;
  onReload: () => Promise<void>;
}

export function CmsAndInboxModule({
  inquiries,
  setInquiries,
  onReload,
}: CmsAndInboxModuleProps) {
  const {
    language,
    aboutContent,
    setAboutContent,
    publicServices,
    setPublicServices,
    refreshPublicData,
    t,
  } = useApp();
  const { isDemoSession, isAdmin, profile } = useAuth();
  const [tab, setTab] = useState<'about' | 'services' | 'inbox'>('about');

  // Editable About Form State
  const [missionEs, setMissionEs] = useState(aboutContent.missionEs);
  const [missionEn, setMissionEn] = useState(aboutContent.missionEn);
  const [visionEs, setVisionEs] = useState(aboutContent.visionEs);
  const [visionEn, setVisionEn] = useState(aboutContent.visionEn);
  const [valuesEs, setValuesEs] = useState(aboutContent.valuesEs);
  const [valuesEn, setValuesEn] = useState(aboutContent.valuesEn);
  const [historyEs, setHistoryEs] = useState(aboutContent.historyEs);
  const [historyEn, setHistoryEn] = useState(aboutContent.historyEn);
  const [isDemoAbout, setIsDemoAbout] = useState(aboutContent.isDemo);
  const [savingAbout, setSavingAbout] = useState(false);
  const [aboutSavedMsg, setAboutSavedMsg] = useState(false);

  // Service Modal State
  const [srvModalOpen, setSrvModalOpen] = useState(false);
  const [editingSrv, setEditingSrv] = useState<CorporateService | null>(null);
  const [titleEs, setTitleEs] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [descEs, setDescEs] = useState('');
  const [descEn, setDescEn] = useState('');
  const [division, setDivision] = useState(CORPORATE_DIVISIONS[0].nameEs);
  const [active, setActive] = useState(true);
  const [order, setOrder] = useState(1);
  const [isDemoSrv, setIsDemoSrv] = useState(false);
  const [savingSrv, setSavingSrv] = useState(false);

  const handleSaveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAbout(true);
    setAboutSavedMsg(false);
    try {
      const nextPayload = {
        missionEs,
        missionEn,
        visionEs,
        visionEn,
        valuesEs,
        valuesEn,
        historyEs,
        historyEn,
        isDemo: isDemoAbout,
      };
      if (isDemoSession) {
        setAboutContent({ ...nextPayload, updatedBy: profile?.uid || 'demo' });
      } else {
        await saveCorporateAbout(nextPayload);
        await refreshPublicData();
      }
      setAboutSavedMsg(true);
    } finally {
      setSavingAbout(false);
    }
  };

  const openCreateService = () => {
    setEditingSrv(null);
    setTitleEs('');
    setTitleEn('');
    setDescEs('');
    setDescEn('');
    setDivision(CORPORATE_DIVISIONS[0].nameEs);
    setActive(true);
    setOrder(publicServices.length + 1);
    setIsDemoSrv(false);
    setSrvModalOpen(true);
  };

  const openEditService = (srv: CorporateService) => {
    setEditingSrv(srv);
    setTitleEs(srv.titleEs);
    setTitleEn(srv.titleEn);
    setDescEs(srv.descriptionEs);
    setDescEn(srv.descriptionEn);
    setDivision(srv.division);
    setActive(srv.active);
    setOrder(srv.order);
    setIsDemoSrv(srv.isDemo);
    setSrvModalOpen(true);
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSrv(true);
    try {
      if (isDemoSession) {
        if (editingSrv) {
          setPublicServices((prev) =>
            prev.map((item) =>
              item.id === editingSrv.id
                ? {
                    ...item,
                    titleEs,
                    titleEn,
                    descriptionEs: descEs,
                    descriptionEn: descEn,
                    division,
                    active,
                    order,
                    isDemo: isDemoSrv,
                  }
                : item
            )
          );
        } else {
          setPublicServices((prev) => [
            ...prev,
            {
              id: `local-srv-${Date.now()}`,
              titleEs,
              titleEn,
              descriptionEs: descEs,
              descriptionEn: descEn,
              division,
              active,
              order,
              isDemo: isDemoSrv,
              createdBy: profile?.uid || 'demo',
            },
          ]);
        }
      } else {
        if (editingSrv) {
          await updateService(editingSrv.id, {
            titleEs,
            titleEn,
            descriptionEs: descEs,
            descriptionEn: descEn,
            division,
            active,
            order,
            isDemo: isDemoSrv,
          });
        } else {
          await createService({
            titleEs,
            titleEn,
            descriptionEs: descEs,
            descriptionEn: descEn,
            division,
            active,
            order,
            isDemo: isDemoSrv,
          });
        }
        await refreshPublicData();
      }
      setSrvModalOpen(false);
    } finally {
      setSavingSrv(false);
    }
  };

  const handleDeleteService = async (srvId: string) => {
    if (isDemoSession) {
      setPublicServices((prev) => prev.filter((item) => item.id !== srvId));
      return;
    }
    await deleteService(srvId);
    await refreshPublicData();
  };

  const handleInquiryStatus = async (inq: ContactInquiry, nextStatus: InquiryStatus) => {
    if (isDemoSession) {
      setInquiries((prev) =>
        prev.map((item) => (item.id === inq.id ? { ...item, status: nextStatus } : item))
      );
      return;
    }
    await updateContactInquiryStatus(inq.id, nextStatus);
    await onReload();
  };

  const handleDeleteInquiry = async (inqId: string) => {
    if (isDemoSession) {
      setInquiries((prev) => prev.filter((item) => item.id !== inqId));
      return;
    }
    await deleteContactInquiry(inqId);
    await onReload();
  };

  const inputClass =
    'w-full rounded-lg px-3.5 py-2 text-sm bg-[#FCFBF6] dark:bg-[#041330] text-[#061A40] dark:text-[#F7F4E8] border border-[#061A40]/20 dark:border-[#C9CCD0]/22 focus:border-[#0874D5] focus:outline-none';

  return (
    <div className="space-y-6">
      {/* Sub-navigation Tabs */}
      <div
        className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFECE0] dark:bg-[#0A2352] border border-[#061A40]/12 dark:border-[#C9CCD0]/15"
        role="tablist"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'about'}
          onClick={() => setTab('about')}
          className={`px-4 py-2 text-xs font-medium rounded-md cursor-pointer ${
            tab === 'about'
              ? 'bg-[#06489A] text-[#F7F4E8]'
              : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
          }`}
        >
          {language === 'es' ? 'Nosotros (Misión / Visión / Valores / Historia)' : 'About (Mission / Vision / Values / History)'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'services'}
          onClick={() => setTab('services')}
          className={`px-4 py-2 text-xs font-medium rounded-md cursor-pointer ${
            tab === 'services'
              ? 'bg-[#06489A] text-[#F7F4E8]'
              : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
          }`}
        >
          {language === 'es' ? 'Catálogo de Servicios' : 'Services Catalog'} ({publicServices.length})
        </button>
        {isAdmin && (
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'inbox'}
            onClick={() => setTab('inbox')}
            className={`px-4 py-2 text-xs font-medium rounded-md cursor-pointer ${
              tab === 'inbox'
                ? 'bg-[#06489A] text-[#F7F4E8]'
                : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
            }`}
          >
            {language === 'es' ? 'Mensajes de Contacto' : 'Contact Inquiries'} ({inquiries.length})
          </button>
        )}
      </div>

      {/* TAB 1: Editable About */}
      {tab === 'about' && (
        <form onSubmit={handleSaveAbout} className="rounded-xl p-6 surface-card space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label htmlFor="cms-mission-es" className="block text-xs font-medium mb-1">
                Misión (Español)
              </label>
              <textarea
                id="cms-mission-es"
                rows={3}
                maxLength={1500}
                value={missionEs}
                onChange={(e) => setMissionEs(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="cms-mission-en" className="block text-xs font-medium mb-1">
                Mission (English)
              </label>
              <textarea
                id="cms-mission-en"
                rows={3}
                maxLength={1500}
                value={missionEn}
                onChange={(e) => setMissionEn(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="cms-vision-es" className="block text-xs font-medium mb-1">
                Visión (Español)
              </label>
              <textarea
                id="cms-vision-es"
                rows={3}
                maxLength={1500}
                value={visionEs}
                onChange={(e) => setVisionEs(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="cms-vision-en" className="block text-xs font-medium mb-1">
                Vision (English)
              </label>
              <textarea
                id="cms-vision-en"
                rows={3}
                maxLength={1500}
                value={visionEn}
                onChange={(e) => setVisionEn(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="cms-values-es" className="block text-xs font-medium mb-1">
                Valores (Español)
              </label>
              <textarea
                id="cms-values-es"
                rows={3}
                maxLength={1500}
                value={valuesEs}
                onChange={(e) => setValuesEs(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="cms-values-en" className="block text-xs font-medium mb-1">
                Values (English)
              </label>
              <textarea
                id="cms-values-en"
                rows={3}
                maxLength={1500}
                value={valuesEn}
                onChange={(e) => setValuesEn(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="cms-history-es" className="block text-xs font-medium mb-1">
                Historia (Español)
              </label>
              <textarea
                id="cms-history-es"
                rows={4}
                maxLength={2000}
                value={historyEs}
                onChange={(e) => setHistoryEs(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="cms-history-en" className="block text-xs font-medium mb-1">
                History (English)
              </label>
              <textarea
                id="cms-history-en"
                rows={4}
                maxLength={2000}
                value={historyEn}
                onChange={(e) => setHistoryEn(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#061A40]/12 dark:border-[#C9CCD0]/14">
            <label className="inline-flex items-center gap-2 text-xs text-[#2B3D5E] dark:text-[#C9CCD0] cursor-pointer">
              <input
                type="checkbox"
                checked={isDemoAbout}
                onChange={(e) => setIsDemoAbout(e.target.checked)}
                className="rounded accent-[#06489A]"
              />
              <span>
                {language === 'es'
                  ? 'Mostrar aviso de contenido demostrativo en la web pública'
                  : 'Display demonstration content label on public website'}
              </span>
            </label>

            <div className="flex items-center gap-3">
              {aboutSavedMsg && (
                <span className="inline-flex items-center gap-1 text-xs text-[#487A35] dark:text-[#86C46D]">
                  <Check className="w-4 h-4" />
                  {t('common.saved')}
                </span>
              )}
              <button
                type="submit"
                disabled={savingAbout}
                className="px-5 py-2.5 rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/60 cursor-pointer"
              >
                {savingAbout ? t('common.saving') : t('common.save')}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* TAB 2: Editable Services Catalog */}
      {tab === 'services' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={openCreateService}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/60 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#FFD86A]" />
              <span>{language === 'es' ? 'Añadir servicio' : 'Add service'}</span>
            </button>
          </div>

          <div className="rounded-xl surface-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#061A40]/12 dark:border-[#C9CCD0]/14 text-xs text-[#536480] dark:text-[#C9CCD0]">
                    <th className="py-3.5 px-5 font-medium">#</th>
                    <th className="py-3.5 px-4 font-medium">
                      {language === 'es' ? 'Servicio' : 'Service'}
                    </th>
                    <th className="py-3.5 px-4 font-medium">{t('common.division')}</th>
                    <th className="py-3.5 px-4 font-medium">{t('common.status')}</th>
                    <th className="py-3.5 px-5 font-medium text-right">{t('common.actions')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#061A40]/8 dark:divide-[#C9CCD0]/10">
                  {publicServices.map((srv) => (
                    <tr key={srv.id} className="hover:bg-[#061A40]/4 dark:hover:bg-white/4">
                      <td className="py-3.5 px-5 font-mono-tabular text-xs text-[#8A5510] dark:text-[#FFD86A]">
                        {srv.order}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-medium text-[#061A40] dark:text-[#F7F4E8]">
                          {language === 'es' ? srv.titleEs : srv.titleEn}
                        </p>
                        <p className="text-xs text-[#536480] dark:text-[#C9CCD0] line-clamp-1">
                          {language === 'es' ? srv.descriptionEs : srv.descriptionEn}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#2B3D5E] dark:text-[#C9CCD0]">
                        {srv.division}
                      </td>
                      <td className="py-3.5 px-4 text-xs">
                        {srv.active
                          ? language === 'es'
                            ? 'Publicado'
                            : 'Published'
                          : language === 'es'
                            ? 'Oculto'
                            : 'Hidden'}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEditService(srv)}
                            aria-label={t('common.edit')}
                            className="p-2 rounded-md text-[#2B3D5E] dark:text-[#C9CCD0] hover:text-[#06489A] dark:hover:text-[#FFD86A] cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteService(srv.id)}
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
          </div>
        </div>
      )}

      {/* TAB 3: Contact Inquiries Inbox (Admin Only) */}
      {tab === 'inbox' && isAdmin && (
        <div className="rounded-xl surface-card overflow-hidden">
          {inquiries.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#536480] dark:text-[#C9CCD0]">
              {language === 'es'
                ? 'Aún no hay mensajes recibidos desde el formulario de contacto.'
                : 'No inquiries submitted from the public contact form yet.'}
            </div>
          ) : (
            <div className="divide-y divide-[#061A40]/10 dark:divide-[#C9CCD0]/12">
              {inquiries.map((inq) => (
                <article key={inq.id} className="p-6 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-medium text-[#061A40] dark:text-[#F7F4E8]">
                        {inq.subject}
                      </h3>
                      <p className="text-xs text-[#536480] dark:text-[#C9CCD0] mt-0.5">
                        {inq.fullName} · {inq.email}
                        {inq.organization ? ` · ${inq.organization}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        aria-label={t('common.status')}
                        value={inq.status}
                        onChange={(e) =>
                          void handleInquiryStatus(inq, e.target.value as InquiryStatus)
                        }
                        className="rounded-md px-2.5 py-1.5 text-xs bg-[#FCFBF6] dark:bg-[#041330] border border-[#061A40]/20 dark:border-[#C9CCD0]/22"
                      >
                        <option value="new">{t('status.new')}</option>
                        <option value="reviewed">{t('status.reviewed')}</option>
                        <option value="archived">{t('status.archived')}</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => void handleDeleteInquiry(inq.id)}
                        aria-label={t('common.delete')}
                        className="p-1.5 rounded-md text-[#536480] hover:text-red-500 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-[#2B3D5E] dark:text-[#C9CCD0] leading-relaxed">
                    {inq.message}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Service Modal */}
      <Modal
        open={srvModalOpen}
        onClose={() => setSrvModalOpen(false)}
        title={
          editingSrv
            ? language === 'es'
              ? 'Editar servicio'
              : 'Edit service'
            : language === 'es'
              ? 'Nuevo servicio'
              : 'New service'
        }
      >
        <form onSubmit={handleSaveService} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="srv-title-es" className="block text-xs font-medium mb-1">
                Título (ES) *
              </label>
              <input
                id="srv-title-es"
                type="text"
                required
                maxLength={140}
                value={titleEs}
                onChange={(e) => setTitleEs(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="srv-title-en" className="block text-xs font-medium mb-1">
                Title (EN) *
              </label>
              <input
                id="srv-title-en"
                type="text"
                required
                maxLength={140}
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="srv-div" className="block text-xs font-medium mb-1">
                {t('common.division')}
              </label>
              <select
                id="srv-div"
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
              <label htmlFor="srv-order" className="block text-xs font-medium mb-1">
                {language === 'es' ? 'Orden' : 'Order'}
              </label>
              <input
                id="srv-order"
                type="number"
                min={1}
                max={999}
                value={order}
                onChange={(e) => setOrder(Number(e.target.value))}
                className={`${inputClass} font-mono-tabular`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="srv-desc-es" className="block text-xs font-medium mb-1">
              Descripción (ES) *
            </label>
            <textarea
              id="srv-desc-es"
              rows={3}
              required
              maxLength={800}
              value={descEs}
              onChange={(e) => setDescEs(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="srv-desc-en" className="block text-xs font-medium mb-1">
              Description (EN) *
            </label>
            <textarea
              id="srv-desc-en"
              rows={3}
              required
              maxLength={800}
              value={descEn}
              onChange={(e) => setDescEn(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="accent-[#06489A]"
              />
              <span>{language === 'es' ? 'Visible en la web pública' : 'Published on public site'}</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isDemoSrv}
                onChange={(e) => setIsDemoSrv(e.target.checked)}
                className="accent-[#06489A]"
              />
              <span>{language === 'es' ? 'Marcar como demostrativo' : 'Mark as demonstration'}</span>
            </label>
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setSrvModalOpen(false)}
              className="px-4 py-2 rounded-lg border border-[#061A40]/20 dark:border-[#C9CCD0]/22 text-sm cursor-pointer"
            >
              {t('common.cancel')}
            </button>
            <button
              type="submit"
              disabled={savingSrv}
              className="px-5 py-2 rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/60 cursor-pointer"
            >
              {savingSrv ? t('common.saving') : t('common.save')}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
