import { createContext, useContext } from "react";

export type AuthUser = {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  role: "user" | "admin";
};

export type AuthState = {
  user: AuthUser | null;
  status: "loading" | "ready" | "error";
};

type AuthContextValue = AuthState & {
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth must be used inside AuthProvider.");
  return auth;
}
