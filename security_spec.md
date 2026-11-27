# Luxora Estates Security Specification

## 1. Data Invariants
1. **Owner-Only Profile & PII Isolation**: A `/users/{userId}` document can only be read, created, or updated by `request.auth.uid == userId` (or verified admin). Users cannot escalate `role` beyond `'client'`.
2. **Master Gate on Saved Residences**: A `/users/{userId}/savedProperties/{propertyId}` document requires parent `/users/{userId}` ownership (`request.auth.uid == userId`) and `incoming().userId == request.auth.uid`.
3. **Consultation Ownership & Terminal Locking**: A `/consultations/{consultationId}` document must always belong to `request.auth.uid`. Initial creation forces `status == 'requested'`. Once `status == 'cancelled'`, non-admin users cannot re-open or mutate the record.
4. **Server Timestamp Integrity**: `createdAt` and `updatedAt` are validated strictly against `request.time`.
5. **Verified Identity**: All mutations require `request.auth != null && request.auth.token.email_verified == true`.

## 2. Dirty Dozen Adversarial Payloads
1. **Identity Spoofing on Profile**: Creating `/users/victimUid` as `attackerUid` -> `PERMISSION_DENIED`.
2. **Role Escalation**: Creating `/users/attackerUid` with `role: 'admin'` -> `PERMISSION_DENIED`.
3. **Ghost Shadow Field on Saved Property**: Creating `/users/u1/savedProperties/p1` with extra `isVip: true` -> `PERMISSION_DENIED`.
4. **Oversized ID Poisoning**: Targeting `/users/u1/savedProperties/${'a'.repeat(200)}` -> `PERMISSION_DENIED`.
5. **Cross-User Consultation Read**: Reading `/consultations/c1` where `resource.data.userId != request.auth.uid` -> `PERMISSION_DENIED`.
6. **Blanket Consultation List**: Listing `/consultations` without `where('userId', '==', uid)` -> `PERMISSION_DENIED`.
7. **Status Shortcutting on Create**: Creating `/consultations/c2` with `status: 'confirmed'` -> `PERMISSION_DENIED`.
8. **Mutating Cancelled Consultation**: Updating `/consultations/c2` when `existing().status == 'cancelled'` -> `PERMISSION_DENIED`.
9. **Spoofed Timestamp**: Creating `/consultations/c3` with past `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
10. **Immutable Owner Tampering**: Updating `/consultations/c1` to change `userId` -> `PERMISSION_DENIED`.
11. **Unverified Email Mutation**: Sending write with `email_verified: false` -> `PERMISSION_DENIED`.
12. **PII Leak via Newsletter List**: Listing `/newsletterSubscribers` as non-owner/non-admin -> `PERMISSION_DENIED`.
