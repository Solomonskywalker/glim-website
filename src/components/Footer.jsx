import { useState } from "react";
import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import LocationMap from "./LocationMap";
import VisitForm from "./VisitForm";
import SocialIcon from "./SocialIcon";
import { ministry } from "./ministryDetails";

function Footer() {
  const [visitFormOpen, setVisitFormOpen] = useState(false);
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">

          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <BrandLogo />
            </Link>
            <p className="footer-description">
              A place of prayer, the Word, and the love of Jesus Christ.
            </p>
          </div>

          <div className="footer-column">
            <h3>Visit Us</h3>
            <p>Every Sunday at 9:00 AM</p>
            <p>Bonendale Abattoir, opposite Petit Bonassama Hospital</p>
            <button type="button" className="footer-visit-button" onClick={() => setVisitFormOpen(true)}>Plan your visit</button>
          </div>

          <div className="footer-column">
            <h3>Get in Touch</h3>
            <a className="footer-contact-link"
               href="https://wa.me/237670025147"
               target="_blank" rel="noreferrer">
              <span className="social-link-content"><SocialIcon name="whatsapp" />WhatsApp: +237 670 025 147</span>
            </a>
            <a className="footer-contact-link" href={`mailto:${ministry.email}`}>
              <span className="social-link-content"><SocialIcon name="email" />{ministry.email}</span>
            </a>
          </div>

          <div className="footer-column">
            <h3>Watch & Connect</h3>
            <div className="footer-links">
              <a href="https://www.youtube.com/@GLIMTV-bz7dz"
                 target="_blank" rel="noreferrer">
                <span className="social-link-content"><SocialIcon name="youtube" />Watch on YouTube</span>
              </a>
            </div>
          </div>

          {/* <div className="footer-column footer-map-column">
            <h3>Find us</h3>
            <LocationMap compact />
          </div> */}

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Grace Love International Ministries. All rights reserved.</p>
          <p className="footer-bottom-tagline">Grace • Love • Faith</p>
        </div>
      </div>
      <VisitForm open={visitFormOpen} onClose={() => setVisitFormOpen(false)} />
    </footer>
  );
}

export default Footer;
