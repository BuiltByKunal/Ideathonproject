import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";
import type { User } from "../types";

interface AuthContextState {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (identity: string, password: string) => Promise<User>;
  register: (payload: {
    name: string;
    email: string;
    phone: string;
    password: string;
    state: string;
    district: string;
    language: "en" | "hi";
  }) => Promise<User>;
  logout: () => void;
  refreshMe: () => Promise<void>;
}

const AuthCtx = createContext<AuthContextState>({
  user: null,
  token: null,
  loading: false,
  login: async () => ({} as User),
  register: async () => ({} as User),
  logout: () => undefined,
  refreshMe: async () => undefined
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem("jansetu_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState<string | null>(localStorage.getItem("jansetu_token"));
  const [loading, setLoading] = useState(false);

  const persist = (nextUser: User, nextToken: string) => {
    setUser(nextUser);
    setToken(nextToken);
    localStorage.setItem("jansetu_user", JSON.stringify(nextUser));
    localStorage.setItem("jansetu_token", nextToken);
  };

  const login = async (identity: string, password: string) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { identity, password });
      persist(data.user, data.token);
      return data.user as User;
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload: {
    name: string;
    email: string;
    phone: string;
    password: string;
    state: string;
    district: string;
    language: "en" | "hi";
  }) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", payload);
      persist(data.user, data.token);
      return data.user as User;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("jansetu_user");
    localStorage.removeItem("jansetu_token");
  };

  const refreshMe = async () => {
    if (!token) return;
    try {
      const { data } = await api.get("/auth/me");
      setUser(data.user);
      localStorage.setItem("jansetu_user", JSON.stringify(data.user));
    } catch {
      logout();
    }
  };

  useEffect(() => {
    refreshMe();
  }, []);

  const value = useMemo(() => ({ user, token, loading, login, register, logout, refreshMe }), [user, token, loading]);

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  return useContext(AuthCtx);
}
