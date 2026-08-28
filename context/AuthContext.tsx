import * as WebBrowser from 'expo-web-browser';
import * as SecureStore from 'expo-secure-store';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Platform } from 'react-native';

import { FACEBOOK_APP_ID, getFacebookRedirectUri } from '@/lib/facebookAuth';
import { loginWithFacebook } from '@/lib/facebookLogin';
import { fetchFacebookProfile } from '@/lib/facebookProfile';
import type { LoginProvider, User } from '@/types';

WebBrowser.maybeCompleteAuthSession();

const SESSION_KEY = 'pilafy.user';
const facebookReady = FACEBOOK_APP_ID.length > 0;

type AuthContextValue = {
  user: User | null;
  ready: boolean;
  signingIn: boolean;
  previewMode: boolean;
  authError: string | null;
  facebookRedirectUri: string;
  signIn: (provider: LoginProvider) => Promise<void>;
  signOut: () => Promise<void>;
  clearAuthError: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

async function writeSession(user: User | null) {
  if (Platform.OS === 'web') {
    if (user) globalThis.localStorage?.setItem(SESSION_KEY, JSON.stringify(user));
    else globalThis.localStorage?.removeItem(SESSION_KEY);
    return;
  }
  if (user) await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(user));
  else await SecureStore.deleteItemAsync(SESSION_KEY);
}

function readSessionSync(): User | null {
  if (typeof globalThis.localStorage === 'undefined') return null;
  try {
    const raw = globalThis.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

async function readSession(): Promise<User | null> {
  if (Platform.OS === 'web') return readSessionSync();
  try {
    const raw = await SecureStore.getItemAsync(SESSION_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readSessionSync);
  const [ready, setReady] = useState(Platform.OS === 'web');
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const facebookRedirectUri = getFacebookRedirectUri();

  useEffect(() => {
    readSession().then((session) => {
      setUser(session);
      setReady(true);
    });
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      ready,
      signingIn,
      previewMode: !facebookReady,
      authError,
      facebookRedirectUri,
      clearAuthError: () => setAuthError(null),
      signIn: async () => {
        setAuthError(null);
        if (!facebookReady) {
          setAuthError('Facebook app ID is not configured.');
          return;
        }
        setSigningIn(true);
        try {
          const token = await loginWithFacebook();
          const next = await fetchFacebookProfile(token);
          await writeSession(next);
          setUser(next);
        } catch (error) {
          setAuthError(error instanceof Error ? error.message : 'Facebook sign-in failed.');
        } finally {
          setSigningIn(false);
        }
      },
      signOut: async () => {
        await writeSession(null);
        setUser(null);
        setAuthError(null);
      },
    }),
    [user, ready, signingIn, authError, facebookRedirectUri],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
