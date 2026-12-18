import { createContext, useCallback, useEffect, useState } from "react";
import {
  getCurrentTeacher, loginTeacher, logoutTeacher,
} from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  // restore the session on page load
  useEffect(() => {
    getCurrentTeacher()
      .then(setTeacher)
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email, password) => {
    const user = await loginTeacher(email, password);
    setTeacher(user);
  }, []);

  const logout = useCallback(async () => {
    await logoutTeacher();
    setTeacher(null);
  }, []);

  return (
    <AuthContext.Provider value={{ teacher, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}