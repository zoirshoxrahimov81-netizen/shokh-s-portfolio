import React from "react";
import { FaInstagram, FaTelegramPlane, FaGithub } from "react-icons/fa";
import "../style/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glass">
        <h2 className="footer-logo">Zoirshox.dev</h2>

        <p className="footer-text">
          Young IT developer passionate about modern technologies,
          clean code and creative design.
        </p>

        {/* SOCIAL ICONS */}
        <div className="footer-socials">
          {/* INSTAGRAM */}
          <a
            href="https://www.instagram.com/r.zoirshox_?igsh=eTJ5OGNqOGc4enpx"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>

          {/* TELEGRAM */}
          <a
            href="https://t.me/x_raximov_o"
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
          >
            <FaTelegramPlane />
          </a>

          {/* GITHUB */}
          <a
            href="https://github.com/zoirshoxrahimov81-netizen"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
        </div>

        <div className="footer-links">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Projects</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Zoirshox. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
