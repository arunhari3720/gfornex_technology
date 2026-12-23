import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { authAPI, readToken, storeToken } from "./_api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(readToken);
  const [master, setMaster] = useState(null);
  const [loading, setLoading] = useState(Boolean(readToken()));
  const [error, setError] = useState("");

  const clear = useCallback(() => {
    storeToken("");
    setToken(""); setMaster(null); setLoading(false);
  }, []);

  useEffect(() => {
    const handle = event => {
      if (event.detail?.token === token) {
        clear();
        setError("Your master session expired. Please sign in again.");
      }
    };
    window.addEventListener("gfornex:unauthorized", handle);
    return () => window.removeEventListener("gfornex:unauthorized", handle);
  }, [token, clear]);

  const checkSession = useCallback(async (signal) => {
    if (!token) { setLoading(false); return; }
    setLoading(true); setError("");
    try {
      const response = await authAPI.profile(token, signal);
      if (!signal?.aborted) setMaster(response.master);
    } catch (err) {
      if (err.name === "AbortError" || signal?.aborted) return;
      if ([401, 403].includes(err.status)) {
        clear(); setError("Please sign in again.");
      } else setError(err.message);
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [token, clear]);

  useEffect(() => {
    const controller = new AbortController();
    checkSession(controller.signal);
    return () => controller.abort();
  }, [checkSession]);

  const login = async (credentials) => {
    const data = await authAPI.login(credentials);
    if (!data.token || !data.master) throw new Error("Invalid login response from server.");
    storeToken(data.token);
    setMaster(data.master);
    setToken(data.token);
    setError("");
    return data;
  };

  const logout = async () => {
    try { if (token) await authAPI.logout(token); }
    finally { clear(); }
  };

  const value = useMemo(() => ({ token, master, loading, error, login, logout, clear, checkSession }), [token, master, loading, error, clear, checkSession]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("AuthProvider is required");
  return auth;
};
