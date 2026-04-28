import { useAuth } from "../context/AuthContext";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/")
  };
  return (
    <nav className="navbar">
      <div className="navbar-logo">Dashboard</div>

      <div className="navbar-links">
        <Link to="/home">Home</Link>
        <Link to="/employee">Employee</Link>
        <Link to="/" onClick={handleLogout}>Logout</Link>        
      </div>
    </nav>
  );
}

export default Navbar;