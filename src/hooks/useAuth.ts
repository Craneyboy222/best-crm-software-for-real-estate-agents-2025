import { useState, useEffect } from 'react';
import jwtDecode from 'jwt-decode';
import { useApi } from './useApi';

type User = {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'sales' | 'service';
};

type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
};

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({ user: null, isAuthenticated: false });
  const { get } = useApi();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const decoded: any = jwtDecode(token);
      setAuthState({ user: decoded.user, isAuthenticated: true });
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await get('/api/auth/login', { email, password });
      localStorage.setItem('token', response.token);
      const decoded: any = jwtDecode(response.token);
      setAuthState({ user: decoded.user, isAuthenticated: true });
    } catch (error) {
      console.error('Login failed', error);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setAuthState({ user: null, isAuthenticated: false });
  };

  return { ...authState, login, logout };
};