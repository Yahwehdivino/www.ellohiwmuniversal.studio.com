import React, { useMemo, useState } from 'react';
import { CheckCheck, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  createNotification,
  deleteNotification,
  markNotificationRead,
} from '../../services/dataService';
import { NotificationType, UserNotification } from '../../types';
import { Modal } from '../ui/Modal';

interface NotificationsModuleProps {
  notifications: UserNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<UserNotification[]>>;
  onReload: () => Promise<void>;
}

export function NotificationsModule({
  notifications,
  setNotifications,
  onReload,
}: NotificationsModuleProps) {
  const { language, t } = useApp();
  const { profile, isDemoSession, isAdmin } = useAuth();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [titleEs, setTitleEs] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [messageEs, setMessageEs] = useState('');
  const [messageEn, setMessageEn] = useState('');
  const [type, setType] = useState<NotificationType>('info');
  const [saving, setSaving] = useState(false);

  const visible = useMemo(() => {
    if (filter === 'unread') return notifications.filter((n) => !n.read);
    return notifications;
  }, [notifications, filter]);

  const handleToggleRead = async (ntf: UserNotification) => {
    if (isDemoSession) {
      setNotifications((prev) =>
        prev.map((item) => (item.id === ntf.id ? { ...item, read: !item.read } : item))
      );
      return;
    }
    await markNotificationRead(ntf.id, !ntf.read);
    await onReload();
  };

  const handleDelete = async (id: string) => {
    if (isDemoSession) {
      setNotifications((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    await deleteNotification(id);
    await onReload();
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    try {
      if (isDemoSession) {
        setNotifications((prev) => [
          {
            id: `local-ntf-${Date.now()}`,
            recipientId: profile.uid,
            titleEs,
            titleEn: titleEn || titleEs,
            messageEs,
            messageEn: messageEn || messageEs,
            type,
            read: false,
            isDemo: true,
          },
          ...prev,
        ]);
      } else {
        await createNotification({
          recipientId: profile.uid,
          titleEs,
          titleEn: titleEn || titleEs,
          messageEs,
          messageEn: messageEn || messageEs,
          type,
        });
        await onReload();
      }
      setTitleEs('');
      setTitleEn('');
      setMessageEs('');
      setMessageEn('');
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full rounded-lg px-3.5 py-2 text-sm bg-[#FCFBF6] dark:bg-[#041330] text-[#061A40] dark:text-[#F7F4E8] border border-[#061A40]/20 dark:border-[#C9CCD0]/22 focus:border-[#0874D5] focus:outline-none';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFECE0] dark:bg-[#0A2352] border border-[#061A40]/12 dark:border-[#C9CCD0]/15"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              filter === 'all'
                ? 'bg-[#06489A] text-[#F7F4E8]'
                : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
            }`}
          >
            {t('common.all')} ({notifications.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'unread'}
            onClick={() => setFilter('unread')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              filter === 'unread'
                ? 'bg-[#06489A] text-[#F7F4E8]'
                : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
            }`}
          >
            {language === 'es' ? 'Sin leer' : 'Unread'} (
            {notifications.filter((n) => !n.read).length})
          </button>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#06489A] hover:bg-[#0874D5] text-[#F7F4E8] text-sm font-medium border border-[#D99A24]/60 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#FFD86A]" />
            <span>{language === 'es' ? 'Crear aviso' : 'Create notice'}</span>
          </button>
        )}
      </div>

      <div className="rounded-xl surface-card overflow-hidden">
        {visible.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#536480] dark:text-[#C9CCD0]">
            {t('common.empty')}
          </div>
        ) : (
          <div className="divide-y divide-[#061A40]/10 dark:divide-[#C9CCD0]/12">
            {visible.map((ntf) => (
              <article
                key={ntf.id}
                className={`p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                  ntf.read ? 'opacity-75' : ''
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#8A5510] dark:text-[#FFD86A]">
                    <span>
                      {ntf.type === 'security'
                        ? language === 'es'
                          ? 'Seguridad'
                          : 'Security'
                        : ntf.type === 'update'
                          ? language === 'es'
                            ? 'Actualización'
                            : 'Update'
                          : language === 'es'
                            ? 'Información'
                            : 'Information'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {ntf.read
                        ? language === 'es'
                          ? 'Leída'
                          : 'Read'
                        : language === 'es'
                          ? 'No leída'
                          : 'Unread'}
                    </span>
                  </div>
                  <h3 className="font-medium text-[#061A40] dark:text-[#F7F4E8]">
                    {language === 'es' ? ntf.titleEs : ntf.titleEn}
                  </h3>
                  <p className="text-sm text-[#2B3D5E] dark:text-[#C9CCD0]">
                    {language === 'es' ? ntf.messageEs : ntf.messageEn}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleToggleRead(ntf)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#061A40]/15 dark:border-[#C9CCD0]/20 text-xs font-medium hover:border-[#D99A24] cursor-pointer whitespace-nowrap"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    <span>
                      {ntf.read
                        ? language === 'es'
                          ? 'Marcar no leída'
                          : 'Mark unread'
                        : language === 'es'
                          ? 'Marcar leída'
                          : 'Mark read'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDelete(ntf.id)}
                    aria-label={t('common.delete')}
                    className="p-2 rounded-lg text-[#536480] hover:text-red-500 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={language === 'es' ? 'Nuevo aviso interno' : 'New internal notice'}
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="ntf-title-es" className="block text-xs font-medium mb-1">
                Título (ES) *
              </label>
              <input
                id="ntf-title-es"
                type="text"
                required
                maxLength={140}
                value={titleEs}
                onChange={(e) => setTitleEs(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="ntf-title-en" className="block text-xs font-medium mb-1">
                Title (EN)
              </label>
              <input
                id="ntf-title-en"
                type="text"
                maxLength={140}
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="ntf-type" className="block text-xs font-medium mb-1">
              {language === 'es' ? 'Tipo' : 'Type'}
            </label>
            <select
              id="ntf-type"
              value={type}
              onChange={(e) => setType(e.target.value as NotificationType)}
              className={inputClass}
            >
              <option value="info">{language === 'es' ? 'Información' : 'Information'}</option>
              <option value="update">{language === 'es' ? 'Actualización' : 'Update'}</option>
              <option value="security">{language === 'es' ? 'Seguridad' : 'Security'}</option>
            </select>
          </div>

          <div>
            <label htmlFor="ntf-msg-es" className="block text-xs font-medium mb-1">
              Mensaje (ES) *
            </label>
            <textarea
              id="ntf-msg-es"
              rows={3}
              required
              maxLength={600}
              value={messageEs}
              onChange={(e) => setMessageEs(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="ntf-msg-en" className="block text-xs font-medium mb-1">
              Message (EN)
            </label>
            <textarea
              id="ntf-msg-en"
              rows={3}
              maxLength={600}
              value={messageEn}
              onChange={(e) => setMessageEn(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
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
              {saving ? t('common.saving') : t('common.create')}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
