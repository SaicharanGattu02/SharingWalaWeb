'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onSessionChange, readSession, writeSession, type Session, type SessionUser } from './api';
import { LoginModal } from '@/components/auth/LoginModal';
import { forgetPushOnSignOut, syncPush } from './push';
import { titleCase } from './chat';

type AuthCtx = {
  /** False until the saved session has been read on the client. */
  ready: boolean;
  session: Session | null;
  user: SessionUser | null;
  /**
   * Resolves true once the visitor is signed in. Opens the phone + OTP sheet
   * when needed; resolves false if they close it.
   */
  requireLogin: (reason?: string) => Promise<boolean>;
  signIn: (s: Session) => void;
  updateUser: (u: Partial<SessionUser>) => void;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [prompt, setPrompt] = useState<{ reason?: string } | null>(null);
  const waiters = useRef<((ok: boolean) => void)[]>([]);

  useEffect(() => {
    setSession(readSession());
    setReady(true);
    return onSessionChange(setSession);
  }, []);

  // Keep this browser's alerts registered for the account that opted in.
  const userId = session?.user?.id;
  useEffect(() => {
    if (userId) void syncPush(userId);
  }, [userId]);


  const settle = useCallback((ok: boolean) => {
    waiters.current.splice(0).forEach((w) => w(ok));
    setPrompt(null);
  }, []);

  const requireLogin = useCallback(
    (reason?: string) => {
      if (readSession()) return Promise.resolve(true);
      return new Promise<boolean>((resolve) => {
        waiters.current.push(resolve);
        setPrompt({ reason });
      });
    },
    []
  );

  const signIn = useCallback((s: Session) => writeSession(s), []);

  const updateUser = useCallback((u: Partial<SessionUser>) => {
    const s = readSession();
    if (s) writeSession({ ...s, user: { ...s.user, ...u } });
  }, []);

  const logout = useCallback(async () => {
    // Sign out of the website only. The backend /auth/logout ends every session
    // of the user (the app too) and clears the phone's push tokens, so the
    // website must not call it. We just stop this browser's alerts.
    if (readSession()) await forgetPushOnSignOut().catch(() => {});
    writeSession(null);
  }, []);

  // Show the name with capital letters everywhere (account, menu, profile).
  const user = useMemo(
    () => (session?.user ? { ...session.user, displayName: titleCase(session.user.displayName) || session.user.displayName } : null),
    [session?.user]
  );

  return (
    <AuthContext.Provider
      value={{ ready, session, user, requireLogin, signIn, updateUser, logout }}
    >
      {children}
      <LoginModal
        open={prompt !== null}
        reason={prompt?.reason}
        onClose={() => settle(false)}
        onDone={() => settle(true)}
      />
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
