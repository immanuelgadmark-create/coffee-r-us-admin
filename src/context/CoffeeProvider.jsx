import useFetch from "../hooks/useFetch";
import { CoffeeContext } from "../hooks/useCoffee";
import { API_URL } from "../api";

const JSON_HEADERS = { "Content-Type": "application/json" };

export default function CoffeeProvider({ children }) {
  const { data, setData, loading, error } = useFetch(`${API_URL}/coffee`);

  // CREATE: POST the new product, then add the server's copy to our list.
  // The server's copy matters because only the server assigns the id.
  async function addCoffee(newCoffee) {
    const response = await fetch(`${API_URL}/coffee`, {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify(newCoffee),
    });
    if (!response.ok) throw new Error("Could not add the product");
    const created = await response.json();
    setData((previous) => [...(previous ?? []), created]);
  }

  // UPDATE: PATCH sends only the fields that changed (e.g. { price: 11 }).
  async function updateCoffee(id, changes) {
    const response = await fetch(`${API_URL}/coffee/${id}`, {
      method: "PATCH",
      headers: JSON_HEADERS,
      body: JSON.stringify(changes),
    });
    if (!response.ok) throw new Error("Could not update the product");
    const updated = await response.json();
    setData((previous) =>
      (previous ?? []).map((item) => (item.id === id ? updated : item))
    );
  }

  // DELETE: remove it on the server first, then from our list.
  async function deleteCoffee(id) {
    const response = await fetch(`${API_URL}/coffee/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Could not delete the product");
    setData((previous) => (previous ?? []).filter((item) => item.id !== id));
  }

  // We update the screen only after the server confirms (a "pessimistic"
  // update). It is slower than guessing, but the screen never shows a change
  // that the database rejected.
  const value = {
    coffee: data ?? [],
    loading,
    error,
    addCoffee,
    updateCoffee,
    deleteCoffee,
  };

  return <CoffeeContext.Provider value={value}>{children}</CoffeeContext.Provider>;
}
