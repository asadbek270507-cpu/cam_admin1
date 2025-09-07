import { useEffect, useState } from "react";
import { onSnapshot } from "firebase/firestore";

export default function useDoc(ref) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!ref) return;
    setLoading(true);
    const unsub = onSnapshot(ref, (snap) => {
      setData(snap.exists() ? { id: snap.id, ...snap.data() } : null);
      setLoading(false);
    }, (e) => {
      setError(e);
      setLoading(false);
    });
    return () => unsub();
  }, [ref]);

  return { data, loading, error };
}
