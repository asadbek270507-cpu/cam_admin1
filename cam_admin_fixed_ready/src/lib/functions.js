import { func } from "./firebaseBoot";
import { httpsCallable } from "firebase/functions";

export const adminCreateStudent  = httpsCallable(func, "adminCreateStudent");
export const adminCreateTeacher  = httpsCallable(func, "adminCreateTeacher");
export const adminDisableUser    = httpsCallable(func, "adminDisableUser");
export const adminDeleteUser     = httpsCallable(func, "adminDeleteUser");
export const adminResetPassword  = httpsCallable(func, "adminResetPassword");
