import { useCallback, useEffect, useState, useRef } from "react";
import { api } from "./_api";

export function useQuery(path, token = "") {
  const [state, setState] = useState({ data: null, error: "", loading: Boolean(path) });
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion(v => v + 1), []);
  useEffect(() => {
    if (!path) {
      setState({ data: null, error: "", loading: false });
      return;
    }
    const controller = new AbortController();
    let active = true;
    setState({ data: null, loading: true, error: "" });
    api(path, { token, signal: controller.signal })
      .then(data => { if (active) setState({ data, loading: false, error: "" }); })
      .catch(error => { if (active && error.name !== "AbortError") setState(s => ({ ...s, loading: false, error: error.message })); });
    return () => { active = false; controller.abort(); };
  }, [path, token, version]);
  return { ...state, reload };
}

export function useMutation() {
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const run = async (fn, onSuccess) => {
    if (lock.current) return;
    lock.current = true;
    setBusy(true); setError(""); setNotice("");
    try {
      const result = await fn();
      setNotice(result?.message || "Changes saved.");
      onSuccess?.(result);
      return result;
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally { lock.current = false; setBusy(false); }
  };
  return { busy, error, notice, run, setError, setNotice };
}
