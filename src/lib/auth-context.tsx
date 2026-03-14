import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User } from './mock-data';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'alumni' | 'student') => void;
  signup: (name: string, email: string, password: string, role: 'alumni' | 'student') => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((email: string, _password: string, role: 'alumni' | 'student') => {
    setUser({ id: role === 'alumni' ? 'u1' : 's1', name: role === 'alumni' ? 'Sarah Chen' : 'Alex Turner', email, role });
  }, []);

  const signup = useCallback((name: string, email: string, _password: string, role: 'alumni' | 'student') => {
    setUser({ id: role === 'alumni' ? 'u-new' : 's-new', name, email, role });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
