import { NavLink } from "react-router";

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Main">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/shop">Shop</NavLink>
      <NavLink to="/admin">Admin Portal</NavLink>
    </nav>
  );
}
