import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import * as storage from '@/src/utils/storage';
import { authApi } from '@/src/api/client';

export type User = {
  id: number;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  role: 'ADMIN' | 'MASTER' | 'CLIENT' | string;
  address?: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (login: string, password: string) => Promise<User>;
  register: (data: Record<string, unknown>) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (data: Partial<User>) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [u, t] = await Promise.all([
          storage.getItem('user'),
          storage.getItem('access_token'),
        ]);
        if (u && t) setUser(JSON.parse(u));
      } catch {
        await Promise.all([
          storage.removeItem('user'),
          storage.removeItem('access_token'),
        ]);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const login = useCallback(async (loginStr: string, password: string) => {
    const { data } = await authApi.login(loginStr, password);
    await storage.setItem('access_token', data.access_token);
    await storage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user as User;
  }, []);

  const register = useCallback(async (payload: Record<string, unknown>) => {
    const { data } = await authApi.register(payload);
    await storage.setItem('access_token', data.access_token);
    await storage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
  }, []);

  const logout = useCallback(async () => {
    await Promise.all([
      storage.removeItem('access_token'),
      storage.removeItem('user'),
    ]);
    setUser(null);
  }, []);

  const updateUser = useCallback(async (patch: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...patch };
      void storage.setItem('user', JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth внутри AuthProvider');
  return ctx;
};
