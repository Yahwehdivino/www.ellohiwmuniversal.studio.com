import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { DEMO_USERS } from '../config/demoData';
import { ensureUserProfile } from '../services/dataService';
import { auth, googleProvider } from '../services/firebase';
import { UserProfile } from '../types';
import { useApp } from './AppContext';

interface AuthContextValue {
  firebaseUser: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  isDemoSession: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isEditorOrAdmin: boolean;
  authError: string | null;
  signingIn: boolean;
  signInWithGoogle: () => Promise<boolean>;
  enterDemoSession: () => void;
  signOutSession: () => Promise<void>;
  updateLocalProfile: (next: UserProfile) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { language, setView, t } = useApp();
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isDemoSession, setIsDemoSession] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user && user.email) {
        setIsDemoSession(false);
        try {
          const loaded = await ensureUserProfile(
            user.uid,
            user.email,
            user.displayName || user.email.split('@')[0],
            language
          );
          setProfile(loaded);
        } catch (err) {
          console.error('Failed to sync profile:', err);
          setProfile({
            uid: user.uid,
            displayName: user.displayName || user.email.split('@')[0],
            email: user.email,
            role: 'member',
            department: 'General',
            status: 'active',
            language,
          });
        }
      } else {
        setProfile((prev) => (isDemoSession ? prev : null));
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, [language, isDemoSession]);

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    setAuthError(null);
    setSigningIn(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user && result.user.email) {
        setIsDemoSession(false);
        const loaded = await ensureUserProfile(
          result.user.uid,
          result.user.email,
          result.user.displayName || result.user.email.split('@')[0],
          language
        );
        setProfile(loaded);
        setView('admin');
        return true;
      }
      return false;
    } catch (error) {
      console.error('Google Sign-In failed:', error);
      setAuthError(t('login.errorPopup'));
      return false;
    } finally {
      setSigningIn(false);
    }
  }, [language, setView, t]);

  const enterDemoSession = useCallback(() => {
    setAuthError(null);
    setIsDemoSession(true);
    setProfile(DEMO_USERS[0]);
    setView('admin');
  }, [setView]);

  const signOutSession = useCallback(async () => {
    setAuthError(null);
    if (firebaseUser) {
      await signOut(auth);
    }
    setIsDemoSession(false);
    setProfile(null);
    setView('public');
  }, [firebaseUser, setView]);

  const updateLocalProfile = useCallback((next: UserProfile) => {
    setProfile(next);
  }, []);

  const isAuthenticated = Boolean((firebaseUser && profile) || (isDemoSession && profile));
  const isAdmin = profile?.role === 'admin';
  const isEditorOrAdmin = profile?.role === 'admin' || profile?.role === 'editor';

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        profile,
        authReady,
        isDemoSession,
        isAuthenticated,
        isAdmin,
        isEditorOrAdmin,
        authError,
        signingIn,
        signInWithGoogle,
        enterDemoSession,
        signOutSession,
        updateLocalProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
