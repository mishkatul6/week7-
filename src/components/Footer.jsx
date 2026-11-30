import { Link } from 'react-router-dom';
import ysseLogo from '../assets/icons/ysse-logo.jpg';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Shared portal footer with navigation links, official social channels, and organization info.
 */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Link to="/" className="footer-brand">
            <span className="footer-logo-wrap">
              <img
                src={ysseLogo}
                alt="YSSE — Stage of Innovation"
                className="footer-logo"
              />
            </span>
          </Link>
          <p className="footer-description">
            Youth School for Social Entrepreneurs (YSSE) is a youth-led global
            platform founded in 2015, empowering young changemakers to tackle
            poverty and unemployment through social entrepreneurship.
          </p>
          <p className="footer-note">
            House 6, Road 3, Senpara Parbata, Mirpur 10, Dhaka 1216, Bangladesh
          </p>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Explore</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About YSSE</Link></li>
            <li><Link to="/notices">Notices</Link></li>
            <li><Link to="/programs">Programs</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Connect With YSSE</h3>
          <ul className="footer-links">
            <li>
              <a
                href="https://www.facebook.com/YSSEGlobal"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/company/ysseglobal/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://youtube.com/@ysseglobal"
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/ysseglobal"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://ysseglobal.org"
                target="_blank"
                rel="noopener noreferrer"
              >
                ysseglobal.org
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {CURRENT_YEAR} Youth School for Social Entrepreneurs (YSSE). All rights reserved.</p>
          <p>Stage of Innovation</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
