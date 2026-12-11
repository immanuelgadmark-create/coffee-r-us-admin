import { useId } from "react";

export default function SearchFilters({
  search,
  onSearchChange,
  origins,
  selectedOrigins,
  onToggleOrigin,
}) {
  // useId gives this input a unique id so the label can point at it.
  const searchId = useId();

  return (
    <aside className="sidebar">
      <label htmlFor={searchId} className="visually-hidden">
        Search products
      </label>
      <input
        id={searchId}
        type="search"
        placeholder="Search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <fieldset>
        <legend>Origin</legend>
        {origins.map((origin) => (
          <label key={origin} className="checkbox">
            <input
              type="checkbox"
              checked={selectedOrigins.includes(origin)}
              onChange={() => onToggleOrigin(origin)}
            />
            {origin}
          </label>
        ))}
      </fieldset>
    </aside>
  );
}
