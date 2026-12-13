import Loading from "./Loading";
import { useState } from "react";
import useCoffee from "../hooks/useCoffee";

// One row = one product, with its own price draft in local state.
function AdminRow({ item }) {
  const { updateCoffee, deleteCoffee } = useCoffee();
  const [price, setPrice] = useState(String(item.price));
  const [message, setMessage] = useState("");

  async function handleSave() {
    const newPrice = Number(price);
    if (price === "" || Number.isNaN(newPrice) || newPrice <= 0) {
      setMessage("Enter a valid price");
      return;
    }
    try {
      await updateCoffee(item.id, { price: newPrice });
      setMessage("Saved");
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function handleDelete() {
    try {
      await deleteCoffee(item.id);
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <li className="admin-row">
      <span className="admin-name">{item.name}</span>
      <input
        type="number"
        step="0.01"
        aria-label={`Price for ${item.name}`}
        value={price}
        onChange={(event) => {
          setPrice(event.target.value);
          setMessage("");
        }}
      />
      <button type="button" onClick={handleSave}>Save price</button>
      <button type="button" onClick={handleDelete}>Delete</button>
      {message && <span role="status">{message}</span>}
    </li>
  );
}

export default function AdminList() {
  const { coffee, loading, error } = useCoffee();

  if (loading) return <Loading />;
  if (error) return <p role="alert">Could not load products: {error}</p>;

  return (
    <section aria-label="Manage products">
      <h2>Manage Products</h2>
      <ul className="admin-list">
        {coffee.map((item) => (
          <AdminRow key={item.id} item={item} />
        ))}
      </ul>
    </section>
  );
}
