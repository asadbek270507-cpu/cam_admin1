import { db } from "./firebaseBoot";
import { collection, doc, query, where, getCountFromServer } from "firebase/firestore";

export const teachersCol   = () => collection(db, "teachers");
export const studentsQuery = () => query(collection(db, "students"), where("deleted", "!=", true));

export async function getCounts() {
  const [t, s] = await Promise.all([
    getCountFromServer(teachersCol()),
    getCountFromServer(studentsQuery()),
  ]);
  return { teachers: t.data().count || 0, students: s.data().count || 0 };
}

export const adminDoc = () => doc(db, "admins", "root");
