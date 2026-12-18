
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const links = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Collections", "/collections"],
  ["Custom Orders", "/custom-orders"],
  ["Craftsmanship", "/craftsmanship"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-inner">

        <Link
          to="/"
          className="brand"
          onClick={() => setOpen(false)}
        >
          <img
            src="/images/logo.png"
            alt="Murugan Wood Sculpture logo"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />

          <span>
            <b>MURUGAN</b>
            <small>WOOD SCULPTURE</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>

      </div>
    </header>
  );
}
