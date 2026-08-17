'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { api, UserProfile } from '@/lib/api';

const DEFAULT_GUEST_USER: UserProfile = {
  id: 'guest-1',
  name: 'Dexter',
  email: 'dexter@gmail.com',
  title: 'Designer',
  username: 'Dexuser',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dexter',
  role: 'Admin',
};

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginAsGuest: () => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<UserProfile>) => Promise<void>;
}

const DEFAULT_AUTH_CONTEXT: AuthContextType = {
  user: DEFAULT_GUEST_USER,
  isAuthenticated: true,
  isLoading: false,
  loginAsGuest: async () => {},
  logout: () => {},
  updateUser: async () => {},
};

const AuthContext = createContext<AuthContextType>(DEFAULT_AUTH_CONTEXT);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(DEFAULT_GUEST_USER);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      const token = typeof window !== 'undefined' ? localStorage.getItem('pyramid_token') : null;
      if (token) {
        try {
          const profile = await api.getProfile();
          setUser(profile);
        } catch {
          setUser(DEFAULT_GUEST_USER);
        }
      } else {
        setUser(DEFAULT_GUEST_USER);
      }
      setIsLoading(false);
    };
    initAuth();
  }, []);

  const loginAsGuest = async () => {
    setIsLoading(true);
    try {
      const res = await api.guestLogin();
      if (typeof window !== 'undefined') {
        localStorage.setItem('pyramid_token', res.accessToken);
      }
      setUser(res.user);
    } catch {
      setUser(DEFAULT_GUEST_USER);
      if (typeof window !== 'undefined') {
        localStorage.setItem('pyramid_token', 'guest-mock-token');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('pyramid_token');
    }
    setUser(null);
  };

  const updateUser = async (data: Partial<UserProfile>) => {
    if (!user) return;
    try {
      const updated = await api.updateProfile(data);
      setUser(updated);
    } catch {
      setUser((prev) => (prev ? { ...prev, ...data } : null));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        loginAsGuest,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  try {
    const context = useContext(AuthContext);
    return context || DEFAULT_AUTH_CONTEXT;
  } catch {
    return DEFAULT_AUTH_CONTEXT;
  }
};
