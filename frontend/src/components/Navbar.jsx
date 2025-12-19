import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">User Management System</span>
      <Link to="/" className="btn btn-outline-light btn-sm">
        Users
      </Link>
    </nav>
  );
}
