# Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Collection Path**: All contact submissions are stored strictly under `/inquiries/{inquiryId}` where `inquiryId` matches `^[a-zA-Z0-9_-]+$` and is at most 128 characters.
2. **Write-Once Public Drop-Box**: Any visitor may `create` a new inquiry only if every required key is present (`name`, `email`, `service`, `message`, `status`, `createdAt`, `updatedAt`), no extra shadow keys exist (only `senderUid` is optionally permitted), `status == 'new'`, `createdAt == request.time`, `updatedAt == request.time`, and all string bounds/patterns pass.
3. **Zero Public PII Exposure**: Unauthenticated users and unrelated signed-in users can NEVER `get` or `list` `/inquiries/{inquiryId}`. Only a verified admin (`email_verified == true` and authorized admin email or `/admins/{uid}` document) or the verified authenticated sender (`resource.data.senderUid == request.auth.uid`) can read an inquiry.
4. **Identity Binding**: If `senderUid` is supplied on create, the caller MUST be signed in with a verified email and `senderUid == request.auth.uid`.
5. **Immutable Audit Trail & Status Transitions**: Once created, `name`, `email`, `service`, `message`, `senderUid`, and `createdAt` are immutable. Only verified admins may update `status` (`new` -> `reviewed` -> `archived`, never reverting from `archived`) and `updatedAt` (`request.time`), or delete inquiries.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection**: `{ name, email, service, message, status: "new", createdAt: NOW, updatedAt: NOW, isAdmin: true }` -> Rejected by `hasOnly(...)`.
2. **Status Pre-Escalation**: `{ ..., status: "reviewed" }` on create -> Rejected by `data.status == 'new'`.
3. **Timestamp Spoofing**: `{ ..., createdAt: "2020-01-01T00:00:00Z" }` -> Rejected by `data.createdAt == request.time`.
4. **Sender UID Spoofing**: Unauthenticated or mismatched `senderUid: "other-user-uid"` -> Rejected by `senderUid == request.auth.uid && email_verified == true`.
5. **ID Poisoning**: Document ID `../../admins/evil` or 500-char ID -> Rejected by `isValidId(inquiryId)`.
6. **Denial-of-Wallet Oversized Message**: `message` with 10,000 characters -> Rejected by `data.message.size() <= 2000`.
7. **Invalid Email Format**: `email: "not-an-email"` -> Rejected by regex `^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$`.
8. **Type Poisoning**: `name: 12345` or `message: ["array"]` -> Rejected by `is string` checks.
9. **Public PII Scrape (`list`)**: Unauthenticated `getDocs(collection(db, 'inquiries'))` -> Rejected because `allow list` requires verified admin or `resource.data.senderUid == request.auth.uid`.
10. **Non-Owner `get`**: Signed-in user B reading user A's inquiry -> Rejected by owner/admin check.
11. **Unverified Admin Spoof**: Token with `email: "snoopd219@gmail.com"` and `email_verified: false` -> Rejected by `request.auth.token.email_verified == true`.
12. **Terminal State / Immutable Field Tamper on Update**: Admin or user modifying `message` or `createdAt`, or updating an `archived` inquiry -> Rejected by `affectedKeys().hasOnly(['status', 'updatedAt'])`, immutability checks, and `existing().status != 'archived'`.
