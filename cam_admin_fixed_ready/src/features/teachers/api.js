import { useMemo } from "react";
import { teachersCol } from "../../lib/firestore";
import useCollection from "../../hooks/useCollection";
import { adminCreateTeacher, adminDisableUser, adminDeleteUser, adminResetPassword } from "../../lib/functions";

export function useTeachers() {
  const q = useMemo(() => teachersCol(), []);
  return useCollection(q);
}

export const createTeacher = async (p) => (await adminCreateTeacher(p)).data;
export const disableTeacher = async (uid, disabled=true) => (await adminDisableUser({ uid, disabled })).data;
export const deleteTeacher = async (uid) => (await adminDeleteUser({ uid })).data;
export const resetTeacherPassword = async (uid) => (await adminResetPassword({ uid })).data;
