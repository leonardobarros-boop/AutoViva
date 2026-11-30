import { createContext, PropsWithChildren, useContext, useState } from 'react';

type User = {
  email: string;
  password: string;
};

type AuthContextValue = {
  user: User | null;
  login: (email: string, password: string) => void;
  updatePassword: (newPassword: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string) => {
    setUser({ email, password });
  };

  const updatePassword = (newPassword: string) => {
    setUser((prev) => (prev ? { ...prev, password: newPassword } : null));
  };

  const logout = () => {
    setUser(null);
  };

  const value: AuthContextValue = {
    user,
    login,
    updatePassword,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error('AuthContext em falta. Verifique se o AuthProvider envolve o componente.');
  }
  return value;
}
