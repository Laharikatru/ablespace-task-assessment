'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { GuestUser } from '@/lib/types';
import { api } from '@/lib/api';

interface GuestAuthContextValue {
  guest: GuestUser | null;
  loading: boolean;
  loginAsGuest: (name: string) => Promise<void>;
  logout: () => void;
}

const GuestAuthContext = createContext<GuestAuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'ablespace-guest';

export function GuestAuthProvider({ children }: { children: ReactNode }) {
  const [guest, setGuest] = useState<GuestUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Restore the guest session on refresh, matching the brief's requirement
  // that Guest Login persists across page refreshes.
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setGuest(JSON.parse(stored));
    setLoading(false);
  }, []);

  const loginAsGuest = async (name: string) => {
    const user = await api.guestLogin(name);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    setGuest(user);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setGuest(null);
  };

  return (
    <GuestAuthContext.Provider value={{ guest, loading, loginAsGuest, logout }}>
      {children}
    </GuestAuthContext.Provider>
  );
}

export function useGuestAuth() {
  const ctx = useContext(GuestAuthContext);
  if (!ctx) throw new Error('useGuestAuth must be used inside <GuestAuthProvider>');
  return ctx;
}
