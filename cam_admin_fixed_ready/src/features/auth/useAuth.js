import { useContext } from "react";
import { AuthContext } from "./AuthProvider.jsx";
export default function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
