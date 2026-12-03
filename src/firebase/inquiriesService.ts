import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ContactFormValues,
  INQUIRY_CONSTRAINTS,
  generateInquiryId,
  sanitizeInquiryInput,
} from '../utils/portfolioMath';
import {
  OperationType,
  auth,
  db,
  handleFirestoreError,
} from './firebaseClient';

export type InquiryStatus = 'new' | 'reviewed' | 'archived';

export interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  service: string;
  message: string;
  status: InquiryStatus;
  senderUid?: string;
  createdAtMs: number;
}

export async function submitContactInquiry(
  values: ContactFormValues
): Promise<{ id: string }> {
  const clean = sanitizeInquiryInput(values);
  const safeService =
    clean.service.length >= INQUIRY_CONSTRAINTS.service.minLength
      ? clean.service
      : 'General Inquiry';
  const inquiryId = generateInquiryId();
  const path = `inquiries/${inquiryId}`;

  const currentUser = auth.currentUser;
  const verifiedUid =
    currentUser &&
    currentUser.emailVerified &&
    INQUIRY_CONSTRAINTS.idPattern.test(currentUser.uid)
      ? currentUser.uid
      : undefined;

  const payload: Record<string, unknown> = {
    name: clean.name,
    email: clean.email,
    service: safeService,
    message: clean.message,
    status: 'new',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (verifiedUid) {
    payload.senderUid = verifiedUid;
  }

  try {
    await setDoc(doc(db, 'inquiries', inquiryId), payload);
    return { id: inquiryId };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeToInquiries(
  options: { isAdmin: boolean; uid: string },
  onData: (items: StoredInquiry[]) => void,
  onError: (err: Error) => void
): () => void {
  const baseCollection = collection(db, 'inquiries');
  const q = options.isAdmin
    ? query(baseCollection, orderBy('createdAt', 'desc'), limit(50))
    : query(baseCollection, where('senderUid', '==', options.uid), limit(25));

  return onSnapshot(
    q,
    (snapshot) => {
      const items: StoredInquiry[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const createdAtTs = data.createdAt as Timestamp | undefined;
        return {
          id: docSnap.id,
          name: String(data.name ?? ''),
          email: String(data.email ?? ''),
          service: String(data.service ?? ''),
          message: String(data.message ?? ''),
          status: (data.status as InquiryStatus) ?? 'new',
          senderUid: data.senderUid ? String(data.senderUid) : undefined,
          createdAtMs: createdAtTs ? createdAtTs.toMillis() : Date.now(),
        };
      });
      items.sort((a, b) => b.createdAtMs - a.createdAtMs);
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, 'inquiries');
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function updateInquiryStatus(
  inquiryId: string,
  status: 'reviewed' | 'archived'
): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiry(inquiryId: string): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
