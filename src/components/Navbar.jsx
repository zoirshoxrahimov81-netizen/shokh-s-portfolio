import { useState } from "react"
import shokh from "../assets/shokh.jpg"
import { Link } from "react-router-dom"
import { FaBars, FaTimes } from "react-icons/fa"
import "../style/Navbar.css"

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar">
      {/* LOGO */}
      <h1 className="logo">shokh</h1>

      {/* LINKS */}
      <div className={`nav-links ${open ? "active" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/projects" onClick={() => setOpen(false)}>My Projects</Link>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <img src={shokh} alt="shokh" />

        {/* MENU ICON */}
        <div className="menu-icon" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
