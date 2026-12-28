import { NavLink } from "react-router";
import "./Navbar.css";

export function Navbar({ title, selectedPage }) {
  return (
    <nav>
      <img src="/logo3.png" alt="Placeholder" />
      <h1>{title}</h1>
      <ul>
        <li><NavLink to="/" className={selectedPage === "home" ? "active" : ""}>Home</NavLink></li>
        <li><NavLink to="/my-games" className={selectedPage === "my-games" ? "active" : ""}>My Games</NavLink></li>
        <li><NavLink to="/other" className={selectedPage === "other" ? "active" : ""}>Other</NavLink></li>
      </ul>
    </nav>
  );
}