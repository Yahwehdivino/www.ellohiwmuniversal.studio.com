/**
 * Security Rules Verification Specification — Dirty Dozen Test Matrix
 * Maps each adversarial payload from security_spec.md to the exact rule guard
 * enforced in firestore.rules for JOURNEY ELLOHIWM® UNIVERSAL ESSENCE CORPORATION.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  targetPath: string;
  operation: 'create' | 'update' | 'get' | 'list' | 'delete';
  expected: 'PERMISSION_DENIED';
  enforcingGuard: string;
}

export const DIRTY_DOZEN_SECURITY_CASES: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Self-Assigned Admin Role on Registration',
    targetPath: '/users/{uid}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    enforcingGuard: "incoming().role == 'member' || (incoming().role == 'admin' && isAdmin())",
  },
  {
    id: 2,
    name: 'Privilege Escalation via Profile Update',
    targetPath: '/users/{uid}',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    enforcingGuard: "affectedKeys().hasOnly(['displayName', 'department', 'language', 'updatedAt'])",
  },
  {
    id: 3,
    name: 'Shadow Ghost Field Injection',
    targetPath: '/projects/{projectId}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    enforcingGuard: 'isValidProject(incoming()) strict keys().hasOnly([...])',
  },
  {
    id: 4,
    name: 'Unverified Admin Email Spoof',
    targetPath: '/contact_inquiries/{inquiryId}',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
    enforcingGuard: 'isVerified() requires request.auth.token.email_verified == true',
  },
  {
    id: 5,
    name: 'Cross-User PII Profile Read',
    targetPath: '/users/{otherUid}',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
    enforcingGuard: 'request.auth.uid == userId || isAdmin()',
  },
  {
    id: 6,
    name: 'Public Contact Inquiry Scraping',
    targetPath: '/contact_inquiries',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
    enforcingGuard: 'allow list: if isAdmin()',
  },
  {
    id: 7,
    name: 'Identity Spoofing on Project Creation',
    targetPath: '/projects/{projectId}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    enforcingGuard: 'incoming().ownerId == request.auth.uid',
  },
  {
    id: 8,
    name: 'Terminal State Bypass on Completed Project',
    targetPath: '/projects/{projectId}',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    enforcingGuard: "existing().status != 'completed' || isAdmin()",
  },
  {
    id: 9,
    name: 'Client Timestamp Forgery',
    targetPath: '/projects/{projectId}',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    enforcingGuard: 'incoming().createdAt == request.time && incoming().updatedAt == request.time',
  },
  {
    id: 10,
    name: 'Immutable Field Mutation (ownerId / createdAt)',
    targetPath: '/projects/{projectId}',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    enforcingGuard: 'incoming().ownerId == existing().ownerId && incoming().createdAt == existing().createdAt',
  },
  {
    id: 11,
    name: 'Value Poisoning / Oversized Payload',
    targetPath: '/projects/{projectId}',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    enforcingGuard: 'isValidProject(incoming()) enforces name.size() <= 140 && progress <= 100',
  },
  {
    id: 12,
    name: 'Path Variable ID Poisoning',
    targetPath: '/projects/invalid$id!with*symbols',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    enforcingGuard: "isValidId(projectId) enforces size() <= 128 && matches('^[a-zA-Z0-9_\\-]+$')",
  },
];
