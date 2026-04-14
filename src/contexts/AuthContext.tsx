import React, { createContext, useContext, useState, useEffect } from 'react';

type User = {
  id: string;
  name: string;
  email: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, name?: string) => void;
  signup: (email: string, name: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for existing session
    const storedUser = localStorage.getItem('poster_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem('poster_user');
      }
    }
    setLoading(false);
  }, []);

  const login = (email: string, name?: string) => {
    // Mock login that creates a session
    const currentUser = { id: Math.random().toString(36).substr(2, 9), name: name || email.split('@')[0], email };
    setUser(currentUser);
    localStorage.setItem('poster_user', JSON.stringify(currentUser));
  };

  const signup = (email: string, name: string) => {
    // Mock signup that acts like login for frontend demo
    login(email, name);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('poster_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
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
