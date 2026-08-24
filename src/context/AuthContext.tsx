import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  tier: string;
  maxPagesAllowed: number;
  totalConversions: number;
  totalTransactionsProcessed: number;
  joinedDate: string;
}

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, name?: string) => void;
  logout: () => void;
  recordConversion: (pages: number, txCount: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_DEMO_USER: UserProfile = {
  id: 'usr-1001',
  name: 'Alex Mercer',
  email: 'alex.mercer@financial.io',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  tier: 'Enterprise Unlimited',
  maxPagesAllowed: 1000,
  totalConversions: 18,
  totalTransactionsProcessed: 3420,
  joinedDate: 'August 2026',
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('statementflow_user');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return null;
        }
      }
    }
    return null;
  });

  const login = (email: string, name?: string) => {
    const formattedName = name || email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      name: formattedName,
      email,
      avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(formattedName)}`,
      tier: 'Enterprise Unlimited (1,000 Pgs)',
      maxPagesAllowed: 1000,
      totalConversions: user ? user.totalConversions : 1,
      totalTransactionsProcessed: user ? user.totalTransactionsProcessed : 48,
      joinedDate: 'August 2026',
    };
    setUser(newUser);
    localStorage.setItem('statementflow_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('statementflow_user');
  };

  const recordConversion = (pages: number, txCount: number) => {
    if (!user) return;
    const updated: UserProfile = {
      ...user,
      totalConversions: user.totalConversions + 1,
      totalTransactionsProcessed: user.totalTransactionsProcessed + txCount,
    };
    setUser(updated);
    localStorage.setItem('statementflow_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        recordConversion,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
