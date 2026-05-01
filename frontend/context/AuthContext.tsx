'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import Cookies from 'js-cookie';
import { authAPI } from '@/lib/api';

interface User {
  id: string;
  email: string;
  name: string;
  location: string; // CRITICAL: user's city/village
  hometown?: string;
  role?: 'user' | 'moderator' | 'admin';
  joinedCommunities?: string[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, name: string, password: string, location: string, hometown?: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user is authenticated on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = Cookies.get('accessToken');
      const storedUser = Cookies.get('user');

      if (token && storedUser) {
        try {
          setUser(JSON.parse(storedUser));
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Failed to parse stored user', error);
          Cookies.remove('accessToken');
          Cookies.remove('user');
        }
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await authAPI.login({ email, password });
      const { accessToken, ...userData } = response.data;

      // Store token in HTTP-only cookie (via server) or regular cookie
      Cookies.set('accessToken', accessToken, {
        expires: 7,
        sameSite: 'strict',
      });
      Cookies.set('user', JSON.stringify(userData), {
        expires: 7,
        sameSite: 'strict',
      });

      setUser(userData);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Login failed', error);
      throw error;
    }
  };

  const register = async (email: string, name: string, password: string, location: string, hometown?: string) => {
    try {
      const response = await authAPI.register({ email, name, password, location, hometown });
      const { accessToken, ...userData } = response.data;

      Cookies.set('accessToken', accessToken, {
        expires: 7,
        sameSite: 'strict',
      });
      Cookies.set('user', JSON.stringify(userData), {
        expires: 7,
        sameSite: 'strict',
      });

      setUser(userData);
      setIsAuthenticated(true);
    } catch (error) {
      console.error('Registration failed', error);
      throw error;
    }
  };

  const logout = () => {
    Cookies.remove('accessToken');
    Cookies.remove('user');
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, register, logout }}>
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
