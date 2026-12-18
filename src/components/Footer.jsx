
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">

        <div>
          <div className="footer-brand">
            <img
              src="/images/logo.png"
              alt="Murugan Wood Sculpture logo"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
            <h3>Murugan Wood Sculpture</h3>
          </div>

          <p>Where Wood Meets Soul, Art Comes Alive.</p>
          <p>
            Traditional woodcraft shaped with care in Kallakurichi,
            Tamil Nadu.
          </p>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/about">Our Story</Link>
          <Link to="/collections">Collections</Link>
          <Link to="/craftsmanship">Craftsmanship</Link>
          <Link to="/gallery">Gallery</Link>
        </div>

        <div>
          <h4>Contact</h4>

          <p><Phone size={15} /> +91 6369857998</p>
          <p><Mail size={15} /> vigneshmurugan646@gmail.com</p>
          <p><MapPin size={15} /> Kallakurichi, Tamil Nadu, India</p>

          <a
            href="https://www.instagram.com/murugan_sculpture?hvrq=MWc4eDVheXFueWZ0ag=="
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-link"
            aria-label="Visit Murugan Wood Sculpture on Instagram"
          >
            <Instagram size={19} />
            <span>Follow us on Instagram</span>
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Murugan Wood Sculpture.
        All rights reserved.
      </div>
    </footer>
  );
}
