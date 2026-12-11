export default function CoffeeCard({ coffee }) {
  return (
    <article className="card">
      <h3>{coffee.name}</h3>
      <p>{coffee.description}</p>
      <p>{coffee.origin}</p>
      <p className="price">${Number(coffee.price).toFixed(2)}</p>
    </article>
  );
}
