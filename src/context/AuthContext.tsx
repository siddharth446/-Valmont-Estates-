import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';
import type {
  ConsultationRecord,
  CurrencyCode,
  Property,
  SavedPropertyRecord,
  ServiceType,
} from '../types/realEstate';

const ADMIN_EMAIL = 'khannasiddharth219@gmail.com';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  currency: CurrencyCode;
  setCurrency: (next: CurrencyCode) => Promise<void>;
  savedProperties: SavedPropertyRecord[];
  consultations: ConsultationRecord[];
  allConsultations: ConsultationRecord[];
  signInWithGoogle: () => Promise<User | null>;
  signOut: () => Promise<void>;
  toggleSavedProperty: (property: Property) => Promise<'saved' | 'removed' | 'auth_required'>;
  updateSavedNote: (propertyId: string, notes: string) => Promise<void>;
  createConsultation: (payload: {
    fullName: string;
    email: string;
    phone?: string;
    serviceType: ServiceType;
    propertyId?: string;
    propertyTitle?: string;
    preferredDate: string;
    notes?: string;
  }) => Promise<{ persisted: boolean; id?: string }>;
  cancelConsultation: (consultationId: string) => Promise<void>;
  updateConsultationStatus: (
    consultationId: string,
    status: 'requested' | 'confirmed' | 'cancelled',
  ) => Promise<void>;
  subscribeNewsletter: (email: string) => Promise<{ persisted: boolean }>;
  authError: string | null;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// The public portfolio demo is isolated from Firebase and does not retain
// contact information. Session storage is optional (private browsing safe).
function readDemo<T>(key: string, fallback: T): T {
  try { const raw = sessionStorage.getItem('valmont.demo.' + key); return raw ? JSON.parse(raw) as T : fallback; }
  catch { return fallback; }
}
function writeDemo(key: string, value: unknown) {
  try { sessionStorage.setItem('valmont.demo.' + key, JSON.stringify(value)); } catch { /* session-only state still works */ }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => readDemo<CurrencyCode>('currency', 'USD'));
  const [savedProperties, setSavedProperties] = useState<SavedPropertyRecord[]>([]);
  const [consultations, setConsultations] = useState<ConsultationRecord[]>([]);
  const [allConsultations, setAllConsultations] = useState<ConsultationRecord[]>([]);
  const [authError, setAuthError] = useState<string | null>(null);
  const [guestSaved, setGuestSaved] = useState<SavedPropertyRecord[]>(() => readDemo('saved', []));
  const [guestBookings, setGuestBookings] = useState<ConsultationRecord[]>(() => readDemo('bookings', []));
  useEffect(() => { writeDemo('saved', guestSaved); }, [guestSaved]);
  useEffect(() => { writeDemo('bookings', guestBookings); }, [guestBookings]);

  const isAdmin = Boolean(
    user && user.email === ADMIN_EMAIL && user.emailVerified,
  );

  // Sync Firebase Auth state and ensure user profile exists
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setSavedProperties([]);
      setConsultations([]);
      setAllConsultations([]);
      if (currentUser && currentUser.emailVerified) {
        const userRef = doc(db, 'users', currentUser.uid);
        try {
          const snap = await getDoc(userRef);
          if (!snap.exists()) {
            await setDoc(userRef, {
              uid: currentUser.uid,
              displayName: (currentUser.displayName || 'Valmont Member').slice(0, 100),
              email: (currentUser.email || '').slice(0, 160),
              photoURL: (currentUser.photoURL || '').slice(0, 500),
              role: 'client',
              preferredCurrency: 'USD',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          } else {
            const data = snap.data();
            if (
              data?.preferredCurrency === 'USD' ||
              data?.preferredCurrency === 'EUR' ||
              data?.preferredCurrency === 'GBP'
            ) {
              setCurrencyState(data.preferredCurrency);
            }
          }
        } catch (error) {
          setAuthError('Your cloud profile could not be loaded. You can still browse the collection.');
        }
      } else {
        setSavedProperties([]);
        setConsultations([]);
        setAllConsultations([]);
      }
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  // Attach Firestore listeners only when authenticated
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified) {
      return;
    }

    const savedPath = `users/${user.uid}/savedProperties`;
    const unsubSaved = onSnapshot(
      collection(db, 'users', user.uid, 'savedProperties'),
      (snapshot) => {
        const items: SavedPropertyRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            propertyId: String(data.propertyId || d.id),
            userId: String(data.userId || user.uid),
            propertyTitle: String(data.propertyTitle || ''),
            location: String(data.location || ''),
            priceUsd: Number(data.priceUsd || 0),
            notes: data.notes ? String(data.notes) : '',
            createdAt: data.createdAt,
          };
        });
        setSavedProperties(items);
      },
      (error) => {
        setAuthError('Cloud shortlist is unavailable. Please retry signing in.');
      },
    );

    const consultPath = 'consultations';
    const consultQuery = query(
      collection(db, consultPath),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc'),
    );
    const unsubConsults = onSnapshot(
      consultQuery,
      (snapshot) => {
        const items: ConsultationRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            userId: String(data.userId),
            fullName: String(data.fullName || ''),
            email: String(data.email || ''),
            phone: data.phone ? String(data.phone) : '',
            serviceType: data.serviceType as ServiceType,
            propertyId: data.propertyId ? String(data.propertyId) : '',
            propertyTitle: data.propertyTitle ? String(data.propertyTitle) : '',
            preferredDate: String(data.preferredDate || ''),
            notes: data.notes ? String(data.notes) : '',
            status: (data.status || 'requested') as 'requested' | 'confirmed' | 'cancelled',
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
          };
        });
        setConsultations(items);
      },
      (error) => {
        setAuthError('Cloud bookings are unavailable. Please retry signing in.');
      },
    );

    let unsubAdmin: (() => void) | undefined;
    if (user.email === ADMIN_EMAIL) {
      const adminQuery = query(collection(db, consultPath), orderBy('createdAt', 'desc'));
      unsubAdmin = onSnapshot(
        adminQuery,
        (snapshot) => {
          const items: ConsultationRecord[] = snapshot.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              userId: String(data.userId),
              fullName: String(data.fullName || ''),
              email: String(data.email || ''),
              phone: data.phone ? String(data.phone) : '',
              serviceType: data.serviceType as ServiceType,
              propertyId: data.propertyId ? String(data.propertyId) : '',
              propertyTitle: data.propertyTitle ? String(data.propertyTitle) : '',
              preferredDate: String(data.preferredDate || ''),
              notes: data.notes ? String(data.notes) : '',
              status: (data.status || 'requested') as 'requested' | 'confirmed' | 'cancelled',
              createdAt: data.createdAt,
              updatedAt: data.updatedAt,
            };
          });
          setAllConsultations(items);
        },
        (error) => {
          setAuthError('Cloud administration is unavailable.');
        },
      );
    }

    return () => {
      unsubSaved();
      unsubConsults();
      if (unsubAdmin) unsubAdmin();
    };
  }, [authReady, user]);

  const signInWithGoogle = async (): Promise<User | null> => {
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to sign in with Google.';
      if (message.includes('unauthorized-domain')) {
        setAuthError(
          `Add ${window.location.hostname} in Firebase Console → Authentication → Settings → Authorized domains to enable Google Sign-In here.`,
        );
      } else if (!message.includes('popup-closed-by-user')) {
        setAuthError('Sign-in was interrupted. Please allow popups and try again.');
      }
      return null;
    }
  };

  const signOut = async () => {
    setAuthError(null);
    await firebaseSignOut(auth);
  };

  const setCurrency = async (next: CurrencyCode) => {
    setCurrencyState(next);
    if (!user) writeDemo('currency', next);
    if (user && user.emailVerified) {
      const userPath = `users/${user.uid}`;
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          preferredCurrency: next,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, userPath);
      }
    }
  };

  const toggleSavedProperty = async (
    property: Property,
  ): Promise<'saved' | 'removed' | 'auth_required'> => {
    if (!user || !user.emailVerified) {
      const exists = guestSaved.some(item => item.propertyId === property.id);
      setGuestSaved(prev => exists ? prev.filter(item => item.propertyId !== property.id) : [
        ...prev, { propertyId: property.id, userId: 'demo', propertyTitle: property.title,
          location: property.location, priceUsd: property.priceUsd, notes: '' }
      ]);
      return exists ? 'removed' : 'saved';
    }
    const safeId = property.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
    const docPath = `users/${user.uid}/savedProperties/${safeId}`;
    const docRef = doc(db, 'users', user.uid, 'savedProperties', safeId);
    const alreadySaved = savedProperties.some((item) => item.propertyId === safeId);

    try {
      if (alreadySaved) {
        await deleteDoc(docRef);
        return 'removed';
      } else {
        await setDoc(docRef, {
          userId: user.uid,
          propertyId: safeId,
          propertyTitle: property.title.slice(0, 120),
          location: property.location.slice(0, 120),
          priceUsd: property.priceUsd,
          notes: '',
          createdAt: serverTimestamp(),
        });
        return 'saved';
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, docPath);
    }
  };

  const updateSavedNote = async (propertyId: string, notes: string) => {
    if (!user || !user.emailVerified) {
      setGuestSaved(prev => prev.map(item => item.propertyId === propertyId ? { ...item, notes: notes.trim().slice(0, 400) } : item));
      return;
    }
    const safeId = propertyId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
    const docPath = `users/${user.uid}/savedProperties/${safeId}`;
    try {
      await updateDoc(doc(db, 'users', user.uid, 'savedProperties', safeId), {
        notes: notes.trim().slice(0, 400),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, docPath);
    }
  };

  const createConsultation = async (payload: {
    fullName: string;
    email: string;
    phone?: string;
    serviceType: ServiceType;
    propertyId?: string;
    propertyTitle?: string;
    preferredDate: string;
    notes?: string;
  }): Promise<{ persisted: boolean; id?: string }> => {
    const activeUser = auth.currentUser;
    if (!activeUser || !activeUser.emailVerified) {
      const id = 'demo-' + crypto.randomUUID();
      // Store only the sample service, residence and date, not submitted PII.
      setGuestBookings(prev => [{
        id, userId: 'demo', fullName: 'Demo visitor', email: '',
        serviceType: payload.serviceType, propertyId: payload.propertyId,
        propertyTitle: payload.propertyTitle, preferredDate: payload.preferredDate,
        status: 'requested',
      }, ...prev]);
      return { persisted: false, id };
    }

    const colPath = 'consultations';
    try {
      const docRef = await addDoc(collection(db, colPath), {
        userId: activeUser.uid,
        fullName: payload.fullName.trim().slice(0, 100),
        email: payload.email.trim().slice(0, 160),
        phone: (payload.phone || '').trim().slice(0, 30),
        serviceType: payload.serviceType,
        propertyId: (payload.propertyId || '').slice(0, 64),
        propertyTitle: (payload.propertyTitle || '').slice(0, 120),
        preferredDate: payload.preferredDate.slice(0, 32),
        notes: (payload.notes || '').trim().slice(0, 600),
        status: 'requested',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return { persisted: true, id: docRef.id };
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, colPath);
    }
  };

  const cancelConsultation = async (consultationId: string) => {
    if (!user || !user.emailVerified) {
      setGuestBookings(prev => prev.map(item => item.id === consultationId ? { ...item, status: 'cancelled' } : item));
      return;
    }
    const docPath = `consultations/${consultationId}`;
    try {
      await updateDoc(doc(db, 'consultations', consultationId), {
        status: 'cancelled',
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, docPath);
    }
  };

  const updateConsultationStatus = async (
    consultationId: string,
    status: 'requested' | 'confirmed' | 'cancelled',
  ) => {
    if (!user || !isAdmin) return;
    const docPath = `consultations/${consultationId}`;
    try {
      await updateDoc(doc(db, 'consultations', consultationId), {
        status,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, docPath);
    }
  };

  const subscribeNewsletter = async (email: string): Promise<{ persisted: boolean }> => {
    if (!user || !user.emailVerified) {
      return { persisted: false };
    }
    const docPath = `newsletterSubscribers/${user.uid}`;
    try {
      await setDoc(doc(db, 'newsletterSubscribers', user.uid), {
        userId: user.uid,
        email: email.trim().slice(0, 160),
        createdAt: serverTimestamp(),
      });
      return { persisted: true };
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, docPath);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        isAdmin,
        currency,
        setCurrency,
        savedProperties: user?.emailVerified ? savedProperties : guestSaved,
        consultations: user?.emailVerified ? consultations : guestBookings,
        allConsultations,
        signInWithGoogle,
        signOut,
        toggleSavedProperty,
        updateSavedNote,
        createConsultation,
        cancelConsultation,
        updateConsultationStatus,
        subscribeNewsletter,
        authError,
        clearAuthError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
