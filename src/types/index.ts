export type Language = 'es' | 'en';
export type ThemeMode = 'dark' | 'light' | 'kai';
export type AppView = 'public' | 'login' | 'admin';

export type UserRole = 'admin' | 'editor' | 'member';
export type UserStatus = 'active' | 'inactive';

export type ProjectStatus = 'planning' | 'active' | 'review' | 'completed';
export type DocumentCategory = 'governance' | 'technical' | 'branding' | 'legal';
export type DocumentAccessLevel = 'public' | 'internal' | 'confidential';
export type NotificationType = 'info' | 'security' | 'update';
export type InquiryStatus = 'new' | 'reviewed' | 'archived';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  role: UserRole;
  department: string;
  status: UserStatus;
  language: Language;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CorporateAboutContent {
  missionEs: string;
  missionEn: string;
  visionEs: string;
  visionEn: string;
  valuesEs: string;
  valuesEn: string;
  historyEs: string;
  historyEn: string;
  isDemo: boolean;
  updatedBy: string;
  updatedAt?: unknown;
}

export interface CorporateService {
  id: string;
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  division: string;
  active: boolean;
  order: number;
  isDemo: boolean;
  createdBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CorporateProject {
  id: string;
  name: string;
  code: string;
  division: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  ownerId: string;
  ownerName: string;
  isDemo: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CorporateDocument {
  id: string;
  title: string;
  category: DocumentCategory;
  summary: string;
  referenceUrl: string;
  version: string;
  accessLevel: DocumentAccessLevel;
  ownerId: string;
  ownerName: string;
  isDemo: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface UserNotification {
  id: string;
  recipientId: string;
  titleEs: string;
  titleEn: string;
  messageEs: string;
  messageEn: string;
  type: NotificationType;
  read: boolean;
  isDemo: boolean;
  createdAt?: unknown;
}

export interface ContactInquiry {
  id: string;
  fullName: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
  status: InquiryStatus;
  createdAt?: unknown;
}

export interface BrandAssets {
  primaryLogoUrl: string | null;
  iconLogoUrl: string | null;
}

export type AdminModuleId =
  | 'dashboard'
  | 'wellness-ai'
  | 'users'
  | 'projects'
  | 'documents'
  | 'cms'
  | 'notifications'
  | 'profile'
  | 'settings';

export type WellnessFocusArea =
  | 'general'
  | 'nutrition'
  | 'movement'
  | 'mindfulness'
  | 'sleep'
  | 'oncology-support';

export interface WellnessChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  focusArea: WellnessFocusArea;
  timestamp: string;
}

export type Backdrop3DRotationMode = 'harmonic' | 'orbit' | 'tilt' | 'paused';

export interface Backdrop3DSettings {
  rotationMode: Backdrop3DRotationMode;
  speedMultiplier: number;
  rotationDirection: 1 | -1;
  depthExpansion: number;
  tiltIntensity: number;
}

