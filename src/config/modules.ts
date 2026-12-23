import { AdminModuleId, UserRole } from '../types';

export interface AdminModuleDefinition {
  id: AdminModuleId;
  labelKey: string;
  descriptionKey: string;
  iconName:
    | 'LayoutDashboard'
    | 'HeartPulse'
    | 'Users'
    | 'FolderKanban'
    | 'FileText'
    | 'Globe'
    | 'Bell'
    | 'UserCircle'
    | 'Settings';
  minRole: UserRole;
  section: 'core' | 'governance' | 'account';
}

/**
 * Extensible Module Registry for JOURNEY ELLOHIWM® UNIVERSAL ESSENCE CORPORATION.
 * Add new corporate modules here to expose them in the navigation sidebar and router
 * without rebuilding the application shell.
 */
export const ADMIN_MODULE_REGISTRY: AdminModuleDefinition[] = [
  {
    id: 'dashboard',
    labelKey: 'admin.nav.dashboard',
    descriptionKey: 'admin.desc.dashboard',
    iconName: 'LayoutDashboard',
    minRole: 'member',
    section: 'core',
  },
  {
    id: 'wellness-ai',
    labelKey: 'admin.nav.wellnessAi',
    descriptionKey: 'admin.desc.wellnessAi',
    iconName: 'HeartPulse',
    minRole: 'member',
    section: 'core',
  },
  {
    id: 'projects',
    labelKey: 'admin.nav.projects',
    descriptionKey: 'admin.desc.projects',
    iconName: 'FolderKanban',
    minRole: 'member',
    section: 'core',
  },
  {
    id: 'documents',
    labelKey: 'admin.nav.documents',
    descriptionKey: 'admin.desc.documents',
    iconName: 'FileText',
    minRole: 'member',
    section: 'core',
  },
  {
    id: 'cms',
    labelKey: 'admin.nav.cms',
    descriptionKey: 'admin.desc.cms',
    iconName: 'Globe',
    minRole: 'editor',
    section: 'governance',
  },
  {
    id: 'users',
    labelKey: 'admin.nav.users',
    descriptionKey: 'admin.desc.users',
    iconName: 'Users',
    minRole: 'admin',
    section: 'governance',
  },
  {
    id: 'notifications',
    labelKey: 'admin.nav.notifications',
    descriptionKey: 'admin.desc.notifications',
    iconName: 'Bell',
    minRole: 'member',
    section: 'account',
  },
  {
    id: 'profile',
    labelKey: 'admin.nav.profile',
    descriptionKey: 'admin.desc.profile',
    iconName: 'UserCircle',
    minRole: 'member',
    section: 'account',
  },
  {
    id: 'settings',
    labelKey: 'admin.nav.settings',
    descriptionKey: 'admin.desc.settings',
    iconName: 'Settings',
    minRole: 'member',
    section: 'account',
  },
];

const ROLE_WEIGHT: Record<UserRole, number> = {
  member: 1,
  editor: 2,
  admin: 3,
};

export function hasModuleAccess(userRole: UserRole, minRole: UserRole): boolean {
  return ROLE_WEIGHT[userRole] >= ROLE_WEIGHT[minRole];
}
