import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { BRAND } from '../config/brand';
import {
  DEMO_ABOUT_CONTENT,
  DEMO_DOCUMENTS,
  DEMO_NOTIFICATIONS,
  DEMO_PROJECTS,
  DEMO_SERVICES,
} from '../config/demoData';
import {
  ContactInquiry,
  CorporateAboutContent,
  CorporateDocument,
  CorporateProject,
  CorporateService,
  DocumentAccessLevel,
  DocumentCategory,
  InquiryStatus,
  Language,
  NotificationType,
  OperationType,
  ProjectStatus,
  UserNotification,
  UserProfile,
  UserRole,
  UserStatus,
} from '../types';
import { auth, db, handleFirestoreError } from './firebase';

const clamp = (value: string, max: number) => value.trim().slice(0, max);

// ─── Public Corporate Content (Nosotros / About) ────────────────────────────
export async function fetchCorporateAbout(): Promise<CorporateAboutContent | null> {
  const path = 'corporate_content/about';
  try {
    const snap = await getDoc(doc(db, 'corporate_content', 'about'));
    if (!snap.exists()) return null;
    return snap.data() as CorporateAboutContent;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveCorporateAbout(
  payload: Omit<CorporateAboutContent, 'updatedBy' | 'updatedAt'>
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const path = 'corporate_content/about';
  try {
    await setDoc(doc(db, 'corporate_content', 'about'), {
      missionEs: clamp(payload.missionEs, 1500),
      missionEn: clamp(payload.missionEn, 1500),
      visionEs: clamp(payload.visionEs, 1500),
      visionEn: clamp(payload.visionEn, 1500),
      valuesEs: clamp(payload.valuesEs, 1500),
      valuesEn: clamp(payload.valuesEn, 1500),
      historyEs: clamp(payload.historyEs, 2000),
      historyEn: clamp(payload.historyEn, 2000),
      isDemo: Boolean(payload.isDemo),
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// ─── Services Catalog (Public Read, Admin Write) ────────────────────────────
export async function fetchServices(): Promise<CorporateService[]> {
  const path = 'services';
  try {
    const q = query(collection(db, path), orderBy('order', 'asc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CorporateService, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createService(input: {
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  division: string;
  active: boolean;
  order: number;
  isDemo?: boolean;
}): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const path = 'services';
  try {
    const ref = await addDoc(collection(db, path), {
      titleEs: clamp(input.titleEs, 140),
      titleEn: clamp(input.titleEn, 140),
      descriptionEs: clamp(input.descriptionEs, 800),
      descriptionEn: clamp(input.descriptionEn, 800),
      division: clamp(input.division, 100),
      active: Boolean(input.active),
      order: Math.max(0, Math.min(999, Math.round(input.order))),
      isDemo: Boolean(input.isDemo ?? false),
      createdBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateService(
  serviceId: string,
  input: {
    titleEs: string;
    titleEn: string;
    descriptionEs: string;
    descriptionEn: string;
    division: string;
    active: boolean;
    order: number;
    isDemo: boolean;
  }
): Promise<void> {
  const path = `services/${serviceId}`;
  try {
    await updateDoc(doc(db, 'services', serviceId), {
      titleEs: clamp(input.titleEs, 140),
      titleEn: clamp(input.titleEn, 140),
      descriptionEs: clamp(input.descriptionEs, 800),
      descriptionEn: clamp(input.descriptionEn, 800),
      division: clamp(input.division, 100),
      active: Boolean(input.active),
      order: Math.max(0, Math.min(999, Math.round(input.order))),
      isDemo: Boolean(input.isDemo),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteService(serviceId: string): Promise<void> {
  const path = `services/${serviceId}`;
  try {
    await deleteDoc(doc(db, 'services', serviceId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ─── Contact Inquiries (Public Create, Admin Read/Update/Delete) ────────────
export async function submitContactInquiry(input: {
  fullName: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
}): Promise<string> {
  const path = 'contact_inquiries';
  try {
    const ref = await addDoc(collection(db, path), {
      fullName: clamp(input.fullName, 120),
      email: clamp(input.email, 200),
      organization: clamp(input.organization || '', 140),
      subject: clamp(input.subject, 160),
      message: clamp(input.message, 2000),
      status: 'new' as InquiryStatus,
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchContactInquiries(): Promise<ContactInquiry[]> {
  const path = 'contact_inquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ContactInquiry, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateContactInquiryStatus(
  inquiryId: string,
  status: InquiryStatus
): Promise<void> {
  const path = `contact_inquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'contact_inquiries', inquiryId), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteContactInquiry(inquiryId: string): Promise<void> {
  const path = `contact_inquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'contact_inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ─── User Profiles & RBAC ───────────────────────────────────────────────────
export async function ensureUserProfile(
  uid: string,
  email: string,
  displayName: string,
  language: Language
): Promise<UserProfile> {
  const path = `users/${uid}`;
  const isBootstrappedAdmin =
    email.toLowerCase() === BRAND.bootstrappedAdminEmail.toLowerCase();
  try {
    const ref = doc(db, 'users', uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const existing = snap.data() as UserProfile;
      if (isBootstrappedAdmin && existing.role !== 'admin') {
        await updateDoc(ref, {
          role: 'admin',
          updatedAt: serverTimestamp(),
        });
        return { ...existing, role: 'admin' };
      }
      return existing;
    }

    const initialRole: UserRole = isBootstrappedAdmin ? 'admin' : 'member';
    const profile: UserProfile = {
      uid,
      displayName: clamp(displayName || email.split('@')[0] || 'Usuario', 120),
      email: clamp(email, 200),
      role: initialRole,
      department: isBootstrappedAdmin ? 'Dirección Corporativa' : 'General',
      status: 'active',
      language,
    };

    await setDoc(ref, {
      ...profile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    if (isBootstrappedAdmin) {
      await setDoc(doc(db, 'admins', uid), {
        uid,
        grantedBy: uid,
        createdAt: serverTimestamp(),
      });
    }

    return profile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchUsers(isAdminUser: boolean): Promise<UserProfile[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  const path = 'users';
  try {
    const q = isAdminUser
      ? query(collection(db, path), limit(100))
      : query(collection(db, path), where('uid', '==', uid), limit(1));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as UserProfile);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateOwnProfile(
  uid: string,
  input: { displayName: string; department: string; language: Language }
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: clamp(input.displayName, 120),
      department: clamp(input.department, 100),
      language: input.language,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminUpdateUser(
  targetUid: string,
  input: {
    displayName: string;
    department: string;
    role: UserRole;
    status: UserStatus;
    language: Language;
  }
): Promise<void> {
  const path = `users/${targetUid}`;
  const currentUid = auth.currentUser?.uid;
  if (!currentUid) throw new Error('Authentication required');
  try {
    await updateDoc(doc(db, 'users', targetUid), {
      displayName: clamp(input.displayName, 120),
      department: clamp(input.department, 100),
      role: input.role,
      status: input.status,
      language: input.language,
      updatedAt: serverTimestamp(),
    });

    if (input.role === 'admin') {
      await setDoc(doc(db, 'admins', targetUid), {
        uid: targetUid,
        grantedBy: currentUid,
        createdAt: serverTimestamp(),
      });
    } else if (targetUid !== currentUid) {
      await deleteDoc(doc(db, 'admins', targetUid)).catch(() => undefined);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

// ─── Projects ───────────────────────────────────────────────────────────────
export async function fetchProjects(isAdminUser: boolean): Promise<CorporateProject[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  const path = 'projects';
  try {
    const q = isAdminUser
      ? query(collection(db, path), orderBy('updatedAt', 'desc'), limit(50))
      : query(collection(db, path), where('ownerId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CorporateProject, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createProject(input: {
  name: string;
  code: string;
  division: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  ownerName: string;
  isDemo?: boolean;
}): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const path = 'projects';
  const normalizedCode = input.code
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, '')
    .slice(0, 32) || 'UEC-001';
  try {
    const ref = await addDoc(collection(db, path), {
      name: clamp(input.name, 140),
      code: normalizedCode,
      division: clamp(input.division, 100),
      description: clamp(input.description, 1000),
      status: input.status,
      progress: Math.max(0, Math.min(100, Math.round(input.progress))),
      ownerId: uid,
      ownerName: clamp(input.ownerName, 120),
      isDemo: Boolean(input.isDemo ?? false),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateProject(
  projectId: string,
  input: {
    name: string;
    code: string;
    division: string;
    description: string;
    status: ProjectStatus;
    progress: number;
  }
): Promise<void> {
  const path = `projects/${projectId}`;
  const normalizedCode = input.code
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, '')
    .slice(0, 32) || 'UEC-001';
  try {
    await updateDoc(doc(db, 'projects', projectId), {
      name: clamp(input.name, 140),
      code: normalizedCode,
      division: clamp(input.division, 100),
      description: clamp(input.description, 1000),
      status: input.status,
      progress: Math.max(0, Math.min(100, Math.round(input.progress))),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteProject(projectId: string): Promise<void> {
  const path = `projects/${projectId}`;
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ─── Documents ──────────────────────────────────────────────────────────────
export async function fetchDocuments(isAdminUser: boolean): Promise<CorporateDocument[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  const path = 'documents';
  try {
    const q = isAdminUser
      ? query(collection(db, path), orderBy('updatedAt', 'desc'), limit(50))
      : query(collection(db, path), where('ownerId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CorporateDocument, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createDocumentRecord(input: {
  title: string;
  category: DocumentCategory;
  summary: string;
  referenceUrl: string;
  version: string;
  accessLevel: DocumentAccessLevel;
  ownerName: string;
  isDemo?: boolean;
}): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');
  const path = 'documents';
  try {
    const ref = await addDoc(collection(db, path), {
      title: clamp(input.title, 160),
      category: input.category,
      summary: clamp(input.summary, 800),
      referenceUrl: clamp(input.referenceUrl || '', 500),
      version: clamp(input.version || '1.0', 24),
      accessLevel: input.accessLevel,
      ownerId: uid,
      ownerName: clamp(input.ownerName, 120),
      isDemo: Boolean(input.isDemo ?? false),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateDocumentRecord(
  docId: string,
  input: {
    title: string;
    category: DocumentCategory;
    summary: string;
    referenceUrl: string;
    version: string;
    accessLevel: DocumentAccessLevel;
  }
): Promise<void> {
  const path = `documents/${docId}`;
  try {
    await updateDoc(doc(db, 'documents', docId), {
      title: clamp(input.title, 160),
      category: input.category,
      summary: clamp(input.summary, 800),
      referenceUrl: clamp(input.referenceUrl || '', 500),
      version: clamp(input.version || '1.0', 24),
      accessLevel: input.accessLevel,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteDocumentRecord(docId: string): Promise<void> {
  const path = `documents/${docId}`;
  try {
    await deleteDoc(doc(db, 'documents', docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ─── Notifications ──────────────────────────────────────────────────────────
export async function fetchNotifications(isAdminUser: boolean): Promise<UserNotification[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  const path = 'notifications';
  try {
    const q = isAdminUser
      ? query(collection(db, path), orderBy('createdAt', 'desc'), limit(50))
      : query(collection(db, path), where('recipientId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<UserNotification, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createNotification(input: {
  recipientId: string;
  titleEs: string;
  titleEn: string;
  messageEs: string;
  messageEn: string;
  type: NotificationType;
  isDemo?: boolean;
}): Promise<string> {
  const path = 'notifications';
  try {
    const ref = await addDoc(collection(db, path), {
      recipientId: clamp(input.recipientId, 128),
      titleEs: clamp(input.titleEs, 140),
      titleEn: clamp(input.titleEn, 140),
      messageEs: clamp(input.messageEs, 600),
      messageEn: clamp(input.messageEn, 600),
      type: input.type,
      read: false,
      isDemo: Boolean(input.isDemo ?? false),
      createdAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function markNotificationRead(notificationId: string, read = true): Promise<void> {
  const path = `notifications/${notificationId}`;
  try {
    await updateDoc(doc(db, 'notifications', notificationId), { read });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteNotification(notificationId: string): Promise<void> {
  const path = `notifications/${notificationId}`;
  try {
    await deleteDoc(doc(db, 'notifications', notificationId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// ─── Guarded Explicit Demo Seed (Admin-initiated, <= 10 docs) ───────────────
export async function seedInitialDemoWorkspace(ownerName: string): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Authentication required');

  // 1. Seed About content if absent
  const existingAbout = await fetchCorporateAbout();
  if (!existingAbout) {
    await saveCorporateAbout({
      missionEs: DEMO_ABOUT_CONTENT.missionEs,
      missionEn: DEMO_ABOUT_CONTENT.missionEn,
      visionEs: DEMO_ABOUT_CONTENT.visionEs,
      visionEn: DEMO_ABOUT_CONTENT.visionEn,
      valuesEs: DEMO_ABOUT_CONTENT.valuesEs,
      valuesEn: DEMO_ABOUT_CONTENT.valuesEn,
      historyEs: DEMO_ABOUT_CONTENT.historyEs,
      historyEn: DEMO_ABOUT_CONTENT.historyEn,
      isDemo: true,
    });
  }

  // 2. Seed Services (2 starter services) if empty
  const existingServices = await fetchServices();
  if (existingServices.length === 0) {
    for (const s of DEMO_SERVICES.slice(0, 3)) {
      await createService({
        titleEs: s.titleEs,
        titleEn: s.titleEn,
        descriptionEs: s.descriptionEs,
        descriptionEn: s.descriptionEn,
        division: s.division,
        active: s.active,
        order: s.order,
        isDemo: true,
      });
    }
  }

  // 3. Seed Projects (2 starter projects) if empty
  const existingProjects = await fetchProjects(true);
  if (existingProjects.length === 0) {
    for (const p of DEMO_PROJECTS.slice(0, 2)) {
      await createProject({
        name: p.name,
        code: p.code,
        division: p.division,
        description: p.description,
        status: p.status,
        progress: p.progress,
        ownerName,
        isDemo: true,
      });
    }
  }

  // 4. Seed Documents (2 starter documents) if empty
  const existingDocs = await fetchDocuments(true);
  if (existingDocs.length === 0) {
    for (const d of DEMO_DOCUMENTS.slice(0, 2)) {
      await createDocumentRecord({
        title: d.title,
        category: d.category,
        summary: d.summary,
        referenceUrl: d.referenceUrl,
        version: d.version,
        accessLevel: d.accessLevel,
        ownerName,
        isDemo: true,
      });
    }
  }

  // 5. Seed Notification (1 starter notification) if empty
  const existingNotifs = await fetchNotifications(true);
  if (existingNotifs.length === 0) {
    const first = DEMO_NOTIFICATIONS[0];
    await createNotification({
      recipientId: uid,
      titleEs: first.titleEs,
      titleEn: first.titleEn,
      messageEs: first.messageEs,
      messageEn: first.messageEn,
      type: first.type,
      isDemo: true,
    });
  }
}
