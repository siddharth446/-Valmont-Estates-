/**
 * Verification specification for Luxora Estates Firestore Security Rules.
 * Validates that every Dirty Dozen adversarial payload is rejected.
 */
export const DIRTY_DOZEN_ASSERTIONS = [
  { id: 'DD-01', target: '/users/victimUid', operation: 'create', expected: 'PERMISSION_DENIED' },
  { id: 'DD-02', target: '/users/attackerUid', operation: 'create', payload: { role: 'admin' }, expected: 'PERMISSION_DENIED' },
  { id: 'DD-03', target: '/users/u1/savedProperties/p1', operation: 'create', payload: { isVip: true }, expected: 'PERMISSION_DENIED' },
  { id: 'DD-04', target: '/users/u1/savedProperties/' + 'a'.repeat(200), operation: 'create', expected: 'PERMISSION_DENIED' },
  { id: 'DD-05', target: '/consultations/c1', operation: 'get', expected: 'PERMISSION_DENIED' },
  { id: 'DD-06', target: '/consultations', operation: 'list', expected: 'PERMISSION_DENIED' },
  { id: 'DD-07', target: '/consultations/c2', operation: 'create', payload: { status: 'confirmed' }, expected: 'PERMISSION_DENIED' },
  { id: 'DD-08', target: '/consultations/c2', operation: 'update', payload: { status: 'requested' }, expected: 'PERMISSION_DENIED' },
  { id: 'DD-09', target: '/consultations/c3', operation: 'create', payload: { createdAt: '2020-01-01T00:00:00Z' }, expected: 'PERMISSION_DENIED' },
  { id: 'DD-10', target: '/consultations/c1', operation: 'update', payload: { userId: 'otherUid' }, expected: 'PERMISSION_DENIED' },
  { id: 'DD-11', target: '/newsletterSubscribers/u1', operation: 'create', auth: { email_verified: false }, expected: 'PERMISSION_DENIED' },
  { id: 'DD-12', target: '/newsletterSubscribers', operation: 'list', expected: 'PERMISSION_DENIED' },
] as const;
