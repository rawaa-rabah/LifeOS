import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const NAV_LINKS = ["Features", "AI", "Pricing", "About"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__inner">
        <div className="logo">
          <div className="logo-box">L</div>
          <span>LifeOS</span>
        </div>

        <ul className="nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`}>{link}</a>
            </li>
          ))}
        </ul>

        <div className="actions">
          <button className="login" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="start" onClick={() => navigate("/signup")}>
            Start Free
          </button>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`mobile-menu ${isOpen ? "mobile-menu--open" : ""}`}>
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} onClick={() => setIsOpen(false)}>
                {link}
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-actions">
          <button className="login" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="start" onClick={() => navigate("/signup")}>
            Start Free
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;