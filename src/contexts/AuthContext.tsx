import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';

// ✅ FIX: Dynamic API URL based on environment
const API_URL = import.meta.env.PROD 
  ? '/api'  // In production (Vercel), use relative path
  : (import.meta.env.VITE_API_URL || 'http://localhost:5000/api');

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  phone?: string;
  name?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
}

interface AuthContextType {
  user: User | null;
  token: string | null;  // ✅ ADDED: Expose token for API calls
  isAuthenticated: boolean;
  loading: boolean;
  register: (userData: any) => Promise<{ success: boolean; error?: string }>;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  getUserFullName: () => string;
  getUserInitials: () => string;
  updateUser: (userData: Partial<User>) => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null); // ✅ ADDED: token state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const setAuthToken = (newToken: string | null) => {
    if (newToken) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
      localStorage.setItem('token', newToken);
      setToken(newToken); // ✅ ADDED: Update token state
    } else {
      delete axios.defaults.headers.common['Authorization'];
      localStorage.removeItem('token');
      setToken(null); // ✅ ADDED: Clear token state
    }
  };

  const getUserFullName = (): string => {
    if (!user) return 'Guest';
    if (user.name) return user.name;
    if (user.firstName && user.lastName) return `${user.firstName} ${user.lastName}`;
    if (user.firstName) return user.firstName;
    if (user.lastName) return user.lastName;
    return user.email.split('@')[0];
  };

  const getUserInitials = (): string => {
    if (!user) return 'G';
    const fullName = getUserFullName();
    const names = fullName.split(' ');
    if (names.length >= 2) {
      return `${names[0][0]}${names[1][0]}`.toUpperCase();
    }
    return fullName.substring(0, 2).toUpperCase();
  };

  const enhanceUser = (userData: User): User => {
    return {
      ...userData,
      name: userData.name || `${userData.firstName} ${userData.lastName}`.trim() || userData.email.split('@')[0],
    };
  };

  useEffect(() => {
    const loadUser = async () => {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        setAuthToken(storedToken);
        try {
          const response = await axios.get(`${API_URL}/auth/me`);
          const enhancedUser = enhanceUser(response.data.user);
          setUser(enhancedUser);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Failed to load user:', error);
          setAuthToken(null);
        }
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const register = async (userData: any) => {
    try {
      const response = await axios.post(`${API_URL}/auth/register`, userData);
      const { token: newToken, user: newUser } = response.data;
      setAuthToken(newToken);
      const enhancedUser = enhanceUser(newUser);
      setUser(enhancedUser);
      setIsAuthenticated(true);
      return { success: true };
    } catch (error: any) {
      console.error('Registration error:', error);
      return { success: false, error: error.response?.data?.message || 'Registration failed' };
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await axios.post(`${API_URL}/auth/login`, { email, password });
      const { token: newToken, user: newUser } = response.data;
      setAuthToken(newToken);
      const enhancedUser = enhanceUser(newUser);
      setUser(enhancedUser);
      setIsAuthenticated(true);
      return { success: true };
    } catch (error: any) {
      console.error('Login error:', error);
      return { success: false, error: error.response?.data?.message || 'Login failed' };
    }
  };

  const logout = () => {
    setAuthToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateUser = async (userData: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await axios.put(`${API_URL}/auth/profile`, userData);
      const updatedUser = enhanceUser(response.data.user);
      setUser(updatedUser);
      return { success: true };
    } catch (error: any) {
      console.error('Update user error:', error);
      return { success: false, error: error.response?.data?.message || 'Failed to update user' };
    }
  };

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        token,  // ✅ ADDED: Expose token
        isAuthenticated, 
        loading, 
        register, 
        login, 
        logout,
        getUserFullName,
        getUserInitials,
        updateUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};