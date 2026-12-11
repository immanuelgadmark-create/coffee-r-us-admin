import { useEffect, useState } from "react";

// Generic GET hook: returns { data, setData, loading, error } for a URL.
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // `ignore` becomes true if the component unmounts (or React StrictMode
    // re-runs this effect in development) before the response arrives,
    // so an outdated request can never overwrite newer state.
    let ignore = false;

    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        return response.json();
      })
      .then((json) => {
        if (!ignore) setData(json);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [url]);

  return { data, setData, loading, error };
}
