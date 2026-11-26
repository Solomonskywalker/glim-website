import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  ["Home", "/"], ["About", "/about"], ["Visit", "/visit"],
  ["Sermons", "/sermons"], ["Events", "/events"],
  ["Get Involved", "/get-involved"], ["Give", "/give"], ["Contact", "/contact"],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={closeMenu} aria-label="GLIM home">
          <span className="brand-mark">G</span><span className="brand-text">GLIM<small>Grace Love International Ministries</small></span>
        </Link>
        <button className="menu-button" type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {links.map(([label, path]) => <NavLink key={path} to={path} end={path === "/"} onClick={closeMenu}>{label}</NavLink>)}
          <a className="nav-visit" href="https://wa.me/237670025147" target="_blank" rel="noreferrer" onClick={closeMenu}>Plan a Visit</a>
        </div>
      </nav>
    </header>
  );
}
export default Navbar;
