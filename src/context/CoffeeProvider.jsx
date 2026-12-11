import useFetch from "../hooks/useFetch";
import { CoffeeContext } from "../hooks/useCoffee";
import { API_URL } from "../api";

export default function CoffeeProvider({ children }) {
  const { data, loading, error } = useFetch(`${API_URL}/coffee`);

  // `data` is null until the request finishes, so fall back to an empty list.
  const value = { coffee: data ?? [], loading, error };

  return <CoffeeContext.Provider value={value}>{children}</CoffeeContext.Provider>;
}
