import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar__brand">
        Speak<span>Up</span>
      </NavLink>
      <div className="navbar__links">
        <NavLink to="/" end className="nav-link">Home</NavLink>
        <NavLink to="/practice" className="nav-link">Practice</NavLink>
        <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
        <NavLink to="/login" className="nav-link">Log in</NavLink>
        <NavLink to="/signup" className="nav-link nav-link--cta">Sign up</NavLink>
      </div>
    </nav>
  );
}
