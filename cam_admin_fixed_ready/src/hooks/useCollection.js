import { useEffect, useState } from "react";
import { onSnapshot } from "firebase/firestore";

export default function useCollection(q) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!q) return;
    setLoading(true);
    const unsub = onSnapshot(q, (snap) => {
      setData(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    }, (e) => {
      setError(e);
      setLoading(false);
    });
    return () => unsub();
  }, [q]);

  return { data, loading, error };
}
