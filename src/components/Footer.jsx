import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">

          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <BrandLogo/><span className="footer-wordmark">GLIM.</span>
            </Link>
            <p className="footer-description">
              A place of prayer, the Word, and the love of Jesus Christ.
            </p>
          </div>

          <div className="footer-column">
            <h3>Visit Us</h3>
            <p>Every Sunday at 9:00 AM</p>
            <p>Bonendale Abattoir, opposite Petit Bonassama Hospital</p>
          </div>

          <div className="footer-column">
            <h3>Get in Touch</h3>
            <a className="footer-contact-link"
               href="https://wa.me/237670025147"
               target="_blank" rel="noreferrer">
              WhatsApp: +237 670 025 147
            </a>
          </div>

          <div className="footer-column">
            <h3>Watch & Connect</h3>
            <div className="footer-links">
              <a href="https://www.youtube.com/@GLIMTV-bz7dz"
                 target="_blank" rel="noreferrer">
                Watch on YouTube
              </a>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Grace Love International Ministries. All rights reserved.</p>
          <p className="footer-bottom-tagline">Grace • Love • Faith</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
