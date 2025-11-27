import { Link, useLocation } from "react-router-dom";
import "./../styles/Navbar.css";

function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className={`navbar ${isHome ? "home-nav" : ""}`}>
      <div className="nav-title">MyPortfolio</div>

      <ul className="nav-options">
        <li><Link to="/">Profile</Link></li>
        <li><Link to="/intern">internship</Link></li>
        <li><Link to="/con">contact</Link></li>
      </ul>
    </div>
  );
}

export default Navbar;