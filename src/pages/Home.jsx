import Loading from "../components/Loading";
import useFetch from "../hooks/useFetch";
import { API_URL } from "../api";

export default function Home() {
  const { data, loading, error } = useFetch(`${API_URL}/store_info`);
  const store = data?.[0]; // store_info is a list with one entry

  if (loading) return <Loading />;
  if (error) return <p role="alert">Could not load store info: {error}</p>;

  return (
    <section className="hero">
      <h1>{store?.name}</h1>
      <p>{store?.description}</p>
      <p>Call us: {store?.phone_number}</p>
    </section>
  );
}
