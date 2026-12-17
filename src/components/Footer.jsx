import { useState } from "react";
import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import VisitForm from "./VisitForm";
import SocialIcon from "./SocialIcon";
import { ministry } from "./ministryDetails";
import "./Footer.css";

const quickLinks = [
  ["About Us", "/about"],
  ["Visit", "/visit"],
  ["Sermons", "/sermons"],
  ["Events", "/events"],
  ["Get Involved", "/get-involved"],
  ["Give", "/give"],
];

function Footer() {
  const [visitFormOpen, setVisitFormOpen] = useState(false);

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" aria-label="Grace Love International Ministries home">
              <BrandLogo />
              <span className="footer-wordmark">Grace Love<span>International Ministries</span></span>
            </Link>
            <p className="footer-description">A place of prayer, the Word, and the love of Jesus Christ.</p>
            <p className="footer-brand-tagline">Grace • Love • Faith</p>
            <div className="footer-socials" aria-label="Connect with us">
              <a href={ministry.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"><SocialIcon name="whatsapp" /></a>
              <a href={ministry.youtube} target="_blank" rel="noreferrer" aria-label="Watch GLIM TV on YouTube"><SocialIcon name="youtube" /></a>
            </div>
          </div>

          <nav className="footer-column" aria-label="Footer quick links">
            <h3>Quick Links</h3>
            <div className="footer-links">
              {quickLinks.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}
            </div>
          </nav>

          <div className="footer-column">
            <h3>Visit Us</h3>
            <div className="footer-details">
              <p>Every Sunday at 9:00 AM</p>
              <p>{ministry.address}</p>
              <button type="button" className="footer-visit-button" onClick={() => setVisitFormOpen(true)}>Plan your visit</button>
            </div>
          </div>

          <div className="footer-column">
            <h3>Contact</h3>
            <div className="footer-details">
              <a className="footer-contact-link" href={ministry.whatsapp} target="_blank" rel="noreferrer"><SocialIcon name="whatsapp" /><span>{ministry.phone}</span></a>
              <a className="footer-contact-link" href={`mailto:${ministry.email}`}><SocialIcon name="email" /><span>{ministry.email}</span></a>
              <a className="footer-contact-link" href={ministry.directions} target="_blank" rel="noreferrer"><span className="footer-pin" aria-hidden="true">⌖</span><span>Get directions</span></a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Grace Love International Ministries. All rights reserved.</p>
        </div>
      </div>
      <VisitForm open={visitFormOpen} onClose={() => setVisitFormOpen(false)} />
    </footer>
  );
}

export default Footer;
