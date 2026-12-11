
import { useState } from "react";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">

      {/* Brand */}
      <a href="#" className="brand" onClick={closeMenu}>
        ✦ NexaFlow
      </a>

      {/* Mobile Menu Button */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Navigation Links */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>

        <a href="#features" onClick={closeMenu}>
          Features
        </a>

        <a href="#statistics" onClick={closeMenu}>
          Statistics
        </a>

        <a href="#testimonials" onClick={closeMenu}>
          Testimonials
        </a>

        <a href="#contact" className="mobile-cta" onClick={closeMenu}>
          Get Started
        </a>

      </div>

      {/* Desktop CTA */}
      <a href="#contact" className="nav-cta">
        Get Started
      </a>

    </nav>
  );
}

export default Navbar;

