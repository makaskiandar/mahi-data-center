import { useCallback, useEffect, useState } from "react";
import { fetchSubmissions } from "../services/submissionService";

export default function useSubmissions() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError("");
    try {
      setStudents(await fetchSubmissions());
    } catch {
      setError("Couldn't load submissions. Check your connection and Appwrite settings.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { students, loading, refreshing, error, reload: () => load(true) };
}