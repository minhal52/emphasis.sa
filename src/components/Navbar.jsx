import { useState, useEffect } from "react"
import { Link } from "react-router-dom"

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Close mobile menu when screen is resized
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMenuOpen(false)
      }
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <div className="navbar-logo">
          <img src="/Logo transparent.png" alt="EMPHASIS Logo" />
        </div>

        {/* Desktop Menu */}
        <nav className="navbar-links">
          <Link to="/">Home</Link>
         
          <Link to="/services">Services</Link>

          <Link to="/safety-quality">Safety & Quality</Link>
           <Link to="/about">About</Link>
          <Link to="/clients">Clients</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>

      {/* Mobile Menu */}
      <nav className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
        <Link to="/services" onClick={() => setMenuOpen(false)}>Services</Link>
        <Link to="/safety-quality" onClick={() => setMenuOpen(false)}>Safety & Quality</Link>
        <Link to="/clients" onClick={() => setMenuOpen(false)}>Clients</Link>
        <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
      </nav>
    </header>
  )
}
