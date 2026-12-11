import CoffeeForm from "../components/CoffeeForm";
import AdminList from "../components/AdminList";

export default function Admin() {
  return (
    <div className="admin">
      <h1>Admin Portal</h1>
      <CoffeeForm />
      <AdminList />
    </div>
  );
}
