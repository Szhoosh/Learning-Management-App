import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from 'react';
import api from '../api/client';
import type {
  AuthResponse,
  CreateUserDto,
  LoginCredentials,
  User,
} from '../types';

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (credentials: LoginCredentials) => Promise<User>;
  signup: (payload: CreateUserDto) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  loading: true,
  login: async () => {
    return {} as User;
  },
  signup: async () => {},
  logout: () => {},
  refreshUser: async () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  const saveSession = (auth: AuthResponse) => {
    setToken(auth.token);
    setUser(auth.user);
    localStorage.setItem('token', auth.token);
    localStorage.setItem('userId', auth.user.id);
    localStorage.setItem('role', auth.user.role);
  };

  const refreshUser = useCallback(async () => {
    const storedToken = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    if (!storedToken || !userId) {
      setUser(null);
      setToken(null);
      setLoading(false);
      return;
    }

    try {
      const res = await api.get(`/user/profile/${userId}`);
      setUser(res.data);
      setToken(storedToken);
    } catch (err) {
      console.error('Failed to refresh user', err);
      logout();
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (credentials: LoginCredentials) => {
    const res = await api.post<AuthResponse>('/auth/login', credentials);
    saveSession(res.data);
    return res.data.user;
  };

  const signup = async (payload: CreateUserDto) => {
    // backend signup returns created user; then auto-login
    await api.post('/auth/signup', payload);
    await login({ name: payload.name, password: payload.password });
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('role');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        signup,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
