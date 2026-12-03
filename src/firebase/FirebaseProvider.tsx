import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { ADMIN_EMAILS, auth, testConnection } from './firebaseClient';

export interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  isAdminUser: boolean;
  authBusy: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    void testConnection();
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    setAuthError(null);
    setAuthBusy(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : 'Unable to sign in with Google.';
      setAuthError(msg);
    } finally {
      setAuthBusy(false);
    }
  };

  const signOutUser = async () => {
    setAuthError(null);
    setAuthBusy(true);
    try {
      await signOut(auth);
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : 'Unable to sign out right now.';
      setAuthError(msg);
    } finally {
      setAuthBusy(false);
    }
  };

  const isAdminUser = Boolean(
    user &&
      user.emailVerified &&
      user.email &&
      ADMIN_EMAILS.includes(user.email as (typeof ADMIN_EMAILS)[number])
  );

  return (
    <FirebaseContext.Provider
      value={{
        user,
        authReady,
        isAdminUser,
        authBusy,
        authError,
        signInWithGoogle,
        signOutUser,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase must be used inside a FirebaseProvider');
  }
  return ctx;
}
