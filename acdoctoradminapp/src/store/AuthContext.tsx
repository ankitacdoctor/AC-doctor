import React, { createContext, useState, useEffect, ReactNode } from 'react';

interface AuthState {
  token: string | null;
  userName: string | null;
  userType: string | null;
  userId: string | null;
  isLoggedIn: boolean;
}

interface Dimensions {
  header: { width: number; height: number };
  sidebar: { width: number; height: number };
}

interface AuthContextType {
  authState: AuthState;
  login: (
    token: string,
    userName: string,
    userType: string,
    userId: string
  ) => boolean;
  logout: () => boolean;
  verify: () => { isAuthentic: boolean };
  dimensions: Dimensions;
  setDimensions: React.Dispatch<React.SetStateAction<Dimensions>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [authState, setAuthState] = useState<AuthState>({
    token: null,
    userName: null,
    userType: null,
    userId: null,
    isLoggedIn: false,
  });

  const [dimensions, setDimensions] = useState<Dimensions>({
    header: { width: 0, height: 0 },
    sidebar: { width: 0, height: 0 },
  });

  const [loading, setLoading] = useState(true); // 🚀 important

  useEffect(() => {
    const storedData = localStorage.getItem('authData');
    if (storedData) {
      const parsed = JSON.parse(storedData);
      setAuthState({ ...parsed, isLoggedIn: true });
    }
    setLoading(false); // mark init done
  }, []);

  const login = (
    token: string,
    userName: string,
    userType: string,
    userId: string
  ) => {
    try {
      const authData = { token, userName, userType, userId };
      localStorage.setItem('authData', JSON.stringify(authData));
      setAuthState({ ...authData, isLoggedIn: true });
      return true;
    } catch {
      throw new Error('##Error While Login AuthContext.tsx');
    }
  };

  const logout = () => {
    try {
      localStorage.removeItem('authData');
      setAuthState({
        token: null,
        userName: null,
        userType: null,
        userId: null,
        isLoggedIn: false,
      });
      return true;
    } catch {
      throw new Error('##Error While Logout AuthContext.tsx');
    }
  };

  const verify = (): { isAuthentic: boolean } => {
    return { isAuthentic: !!authState.token };
  };

  return (
    <AuthContext.Provider
      value={{ authState, login, logout, verify, setDimensions, dimensions }}
    >
      {loading ? <div>Loading...</div> : children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
