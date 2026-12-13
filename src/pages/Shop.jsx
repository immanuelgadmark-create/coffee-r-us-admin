import Loading from "../components/Loading";
import { useMemo, useState } from "react";
import useCoffee from "../hooks/useCoffee";
import SearchFilters from "../components/SearchFilters";
import CoffeeCard from "../components/CoffeeCard";

export default function Shop() {
  const { coffee, loading, error } = useCoffee();
  const [search, setSearch] = useState("");
  const [selectedOrigins, setSelectedOrigins] = useState([]);

  // Every distinct origin in the data, sorted, for the checkboxes.
  const origins = useMemo(
    () => [...new Set(coffee.map((item) => item.origin))].sort(),
    [coffee]
  );

  // A product is shown when it matches the search text AND either no origin
  // is ticked or its origin is one of the ticked boxes.
  const visibleCoffee = useMemo(() => {
    const term = search.trim().toLowerCase();
    return coffee.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(term);
      const matchesOrigin =
        selectedOrigins.length === 0 || selectedOrigins.includes(item.origin);
      return matchesSearch && matchesOrigin;
    });
  }, [coffee, search, selectedOrigins]);

  // Add the origin if it's missing, remove it if it's already ticked.
  function toggleOrigin(origin) {
    setSelectedOrigins((previous) =>
      previous.includes(origin)
        ? previous.filter((o) => o !== origin)
        : [...previous, origin]
    );
  }

  // All hooks are above these early returns, which keeps the hook order stable.
  if (loading) return <Loading />;
  if (error) return <p role="alert">Could not load products: {error}</p>;

  return (
    <div className="shop">
      <h1 className="visually-hidden">Shop</h1>
      <SearchFilters
        search={search}
        onSearchChange={setSearch}
        origins={origins}
        selectedOrigins={selectedOrigins}
        onToggleOrigin={toggleOrigin}
      />
      <section className="grid" aria-label="Products">
        {visibleCoffee.length === 0 ? (
          <p>No products found.</p>
        ) : (
          visibleCoffee.map((item) => <CoffeeCard key={item.id} coffee={item} />)
        )}
      </section>
    </div>
  );
}
