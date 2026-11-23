import { useEffect, useState, type ReactNode } from "react";
import { AuthContext, type AuthState, type AuthUser } from "../../hooks/auth.ts";

const getCurrentUser = async (signal?: AbortSignal): Promise<AuthUser | null> => {
  const response = await fetch("/api/auth/me", { signal });

  if (response.status === 401) return null;
  if (!response.ok) throw new Error("Could not check your session.");

  return response.json();
};

type AuthProviderProps = {
  children: ReactNode;
};

const AuthProvider = ({ children }: AuthProviderProps) => {
  const [auth, setAuth] = useState<AuthState>({
    status: "loading",
    user: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    const finishInitialCheck = (result: AuthState) => {
      if (controller.signal.aborted) return;
      setAuth((current) => (current.status === "loading" ? result : current));
    };

    getCurrentUser(controller.signal).then(
      (user) => finishInitialCheck({ status: "ready", user }),
      () => finishInitialCheck({ status: "error", user: null }),
    );

    return () => controller.abort();
  }, []);

  const login = async (email: string, password: string) => {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const body = await response.json().catch(() => null);
      throw new Error(typeof body?.message === "string" ? body.message : "Could not log in.");
    }

    const user = await getCurrentUser();
    if (!user) throw new Error("Could not establish your session.");

    setAuth({ status: "ready", user });
  };

  const logout = async () => {
    const response = await fetch("/api/auth/logout", { method: "POST" });
    if (!response.ok) throw new Error("Could not log out.");

    setAuth({ status: "ready", user: null });
  };

  return <AuthContext.Provider value={{ ...auth, login, logout }}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
