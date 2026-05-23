'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Usuario } from '../lib/types';
import { mockUsuarios } from '../lib/mockData';
import { useRouter, usePathname } from 'next/navigation';

interface AuthContextType {
  user: Usuario | null;
  isAuthenticated: boolean;
  login: (email: string, senha?: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Usuario | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Check local storage on mount
    const storedUserId = localStorage.getItem('auth_user_id');
    if (storedUserId) {
      const foundUser = mockUsuarios.find(u => u.id === storedUserId);
      if (foundUser) {
        setUser(foundUser);
      } else {
        localStorage.removeItem('auth_user_id');
      }
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // Protect routes
    if (!isLoading) {
      const isAuthRoute = pathname === '/login' || pathname === '/registro';
      if (!user && !isAuthRoute) {
        router.push('/login');
      } else if (user && isAuthRoute) {
        router.push('/dashboard');
      }
    }
  }, [user, isLoading, pathname, router]);

  const login = async (email: string, senha?: string) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // In a real app, we would verify the password here
      const foundUser = mockUsuarios.find(u => u.email === email);
      
      if (foundUser) {
        setUser(foundUser);
        localStorage.setItem('auth_user_id', foundUser.id);
        router.push('/dashboard');
      } else {
        throw new Error('Usuário não encontrado');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth_user_id');
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
