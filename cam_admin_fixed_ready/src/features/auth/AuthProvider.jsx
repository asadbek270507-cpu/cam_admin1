import React, { createContext, useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut as fbSignOut } from "firebase/auth";
import { auth } from "../../lib/firebaseBoot";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u || null);
      setInitializing(false);
    });
    return unsub;
  }, []);

  const clearError = () => setError(null);

  const signIn = async (email, password) => {
    setAuthLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (e) {
      setError(e);
      throw e;
    } finally {
      setAuthLoading(false);
    }
  };

  const signOut = async () => {
    setAuthLoading(true);
    try {
      await fbSignOut(auth);
    } finally {
      setAuthLoading(false);
    }
  };

  const value = useMemo(
    () => ({ user, initializing, authLoading, error, signIn, signOut, clearError }),
    [user, initializing, authLoading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
