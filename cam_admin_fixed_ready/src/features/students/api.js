import { useMemo } from "react";
import { studentsCol } from "../../lib/firestore";
import useCollection from "../../hooks/useCollection";
import { adminCreateStudent } from "../../lib/functions";

export function useStudents() {
  const q = useMemo(() => studentsCol(), []);
  return useCollection(q);
}

export async function createStudent({ fullName, email, password, teacherId }) {
  // Expects a callable function deployed; otherwise will throw
  const res = await adminCreateStudent({ fullName, email, password, teacherId });
  return res.data;
}
