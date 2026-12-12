import { Link } from 'react-router-dom';
import { siteConfig } from '../data/campusData.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Link to="/" className="footer-brand">{siteConfig.name}</Link>
          <p className="footer-tagline">{siteConfig.footerTagline}</p>
        </div>
        <p className="footer-address">{siteConfig.address}</p>
      </div>
    </footer>
  );
}
