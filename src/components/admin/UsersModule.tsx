import React, { useMemo, useState } from 'react';
import { Search, Shield } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { adminUpdateUser } from '../../services/dataService';
import { UserProfile, UserRole, UserStatus } from '../../types';
import { Modal } from '../ui/Modal';

interface UsersModuleProps {
  users: UserProfile[];
  setUsers: React.Dispatch<React.SetStateAction<UserProfile[]>>;
  onReload: () => Promise<void>;
}

export function UsersModule({ users, setUsers, onReload }: UsersModuleProps) {
  const { language, t } = useApp();
  const { isDemoSession, isAdmin } = useAuth();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
  const [editing, setEditing] = useState<UserProfile | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [department, setDepartment] = useState('');
  const [role, setRole] = useState<UserRole>('member');
  const [status, setStatus] = useState<UserStatus>('active');
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchesRole = roleFilter === 'all' || u.role === roleFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        u.displayName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q);
      return matchesRole && matchesSearch;
    });
  }, [users, search, roleFilter]);

  const openEdit = (u: UserProfile) => {
    setEditing(u);
    setDisplayName(u.displayName);
    setDepartment(u.department);
    setRole(u.role);
    setStatus(u.status);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      if (isDemoSession) {
        setUsers((prev) =>
          prev.map((u) =>
            u.uid === editing.uid ? { ...u, displayName, department, role, status } : u
          )
        );
      } else {
        await adminUpdateUser(editing.uid, {
          displayName,
          department,
          role,
          status,
          language: editing.language,
        });
        await onReload();
      }
      setEditing(null);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'w-full rounded-lg px-3.5 py-2 text-sm bg-[#FCFBF6] dark:bg-[#041330] text-[#061A40] dark:text-[#F7F4E8] border border-[#061A40]/20 dark:border-[#C9CCD0]/22 focus:border-[#0874D5] focus:outline-none';

  return (
    <div className="space-y-6">
      <div className="rounded-xl p-4 surface-card-gold flex items-start gap-3 text-xs text-[#2B3D5E] dark:text-[#C9CCD0]">
        <Shield className="w-4 h-4 text-[#8A5510] dark:text-[#FFD86A] shrink-0 mt-0.5" />
        <p>
          {language === 'es'
            ? 'Los usuarios se registran automáticamente al iniciar sesión con su cuenta de Google autorizada. Las contraseñas nunca se almacenan en esta aplicación; solo los administradores pueden elevar o revocar roles.'
            : 'Users register automatically upon signing in with an authorized Google account. Passwords are never stored in this application; only administrators can elevate or revoke roles.'}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#536480] dark:text-[#C9CCD0]" />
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
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#EFECE0] dark:bg-[#0A2352] border border-[#061A40]/12 dark:border-[#C9CCD0]/15"
          role="tablist"
        >
          {(['all', 'admin', 'editor', 'member'] as const).map((r) => (
            <button
              key={r}
              type="button"
              role="tab"
              aria-selected={roleFilter === r}
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                roleFilter === r
                  ? 'bg-[#06489A] text-[#F7F4E8]'
                  : 'text-[#2B3D5E] dark:text-[#C9CCD0]'
              }`}
            >
              {r === 'all' ? t('common.all') : t(`admin.role.${r}`)}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl surface-card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#536480] dark:text-[#C9CCD0]">
            {t('common.empty')}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#061A40]/12 dark:border-[#C9CCD0]/14 text-xs text-[#536480] dark:text-[#C9CCD0]">
                  <th className="py-3.5 px-5 font-medium">
                    {language === 'es' ? 'Usuario' : 'User'}
                  </th>
                  <th className="py-3.5 px-4 font-medium">
                    {language === 'es' ? 'Departamento' : 'Department'}
                  </th>
                  <th className="py-3.5 px-4 font-medium">
                    {language === 'es' ? 'Rol' : 'Role'}
                  </th>
                  <th className="py-3.5 px-4 font-medium">{t('common.status')}</th>
                  {isAdmin && (
                    <th className="py-3.5 px-5 font-medium text-right">{t('common.actions')}</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#061A40]/8 dark:divide-[#C9CCD0]/10">
                {filtered.map((u) => (
                  <tr
                    key={u.uid}
                    className="hover:bg-[#061A40]/4 dark:hover:bg-white/4 transition-corporate"
                  >
                    <td className="py-3.5 px-5">
                      <p className="font-medium text-[#061A40] dark:text-[#F7F4E8]">
                        {u.displayName}
                      </p>
                      <p className="text-xs font-mono-tabular text-[#536480] dark:text-[#C9CCD0]">
                        {u.email}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#2B3D5E] dark:text-[#C9CCD0]">
                      {u.department}
                    </td>
                    <td className="py-3.5 px-4 text-xs font-medium text-[#8A5510] dark:text-[#FFD86A]">
                      {t(`admin.role.${u.role}`)}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#2B3D5E] dark:text-[#C9CCD0]">
                      {u.status === 'active'
                        ? language === 'es'
                          ? 'Activo'
                          : 'Active'
                        : language === 'es'
                          ? 'Inactivo'
                          : 'Inactive'}
                    </td>
                    {isAdmin && (
                      <td className="py-3.5 px-5 text-right">
                        <button
                          type="button"
                          onClick={() => openEdit(u)}
                          className="text-xs font-medium text-[#06489A] dark:text-[#21A8F6] hover:underline cursor-pointer"
                        >
                          {t('common.edit')}
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={language === 'es' ? 'Gestionar permisos de usuario' : 'Manage user permissions'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label htmlFor="usr-name" className="block text-xs font-medium mb-1">
              {language === 'es' ? 'Nombre visible' : 'Display name'}
            </label>
            <input
              id="usr-name"
              type="text"
              required
              maxLength={120}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="usr-dept" className="block text-xs font-medium mb-1">
              {language === 'es' ? 'Departamento' : 'Department'}
            </label>
            <input
              id="usr-dept"
              type="text"
              maxLength={100}
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="usr-role" className="block text-xs font-medium mb-1">
                {language === 'es' ? 'Rol' : 'Role'}
              </label>
              <select
                id="usr-role"
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className={inputClass}
              >
                <option value="admin">{t('admin.role.admin')}</option>
                <option value="editor">{t('admin.role.editor')}</option>
                <option value="member">{t('admin.role.member')}</option>
              </select>
            </div>
            <div>
              <label htmlFor="usr-status" className="block text-xs font-medium mb-1">
                {t('common.status')}
              </label>
              <select
                id="usr-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as UserStatus)}
                className={inputClass}
              >
                <option value="active">{language === 'es' ? 'Activo' : 'Active'}</option>
                <option value="inactive">{language === 'es' ? 'Inactivo' : 'Inactive'}</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(null)}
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
