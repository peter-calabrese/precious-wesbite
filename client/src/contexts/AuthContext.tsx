import { createContext, useContext, useEffect, useState } from "react";

interface AuthContextType {
  session: boolean | null;
  loading: boolean;
  // refresh: () => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<boolean | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const checkSession = async (): Promise<void> => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/api/auth/session`,
          {
            credentials: "include",
          },
        );
        setSession(res.ok ? true : null);
      } catch {
        setSession(null);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const logout = async (): Promise<void> => {
    await fetch(`${import.meta.env.VITE_API_URL}/api/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
    setSession(null);
  };

  return (
    <AuthContext.Provider
      value={{ session, loading, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
