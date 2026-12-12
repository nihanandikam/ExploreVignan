import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft, Home } from 'lucide-react';
import { siteConfig } from '../data/campusData.js';

export default function Header() {
  const { pathname } = useLocation();
  const parts = pathname.split('/').filter(Boolean); // e.g. ['category', 'blocks', 'A-Block']
  const isHome = parts.length === 0;
  const parent = parts.length >= 3 ? `/category/${parts[1]}` : '/';

  return (
    <header className="site-header">
      <div className="container header-inner">
        {!isHome && (
          <Link to={parent} className="icon-btn" aria-label="Go back">
            <ChevronLeft size={26} aria-hidden="true" />
          </Link>
        )}
        <Link to="/" className="brand" aria-label={`${siteConfig.name}, go to homepage`}>
          {siteConfig.name}
        </Link>
        {!isHome && (
          <Link to="/" className="icon-btn" aria-label="Home">
            <Home size={22} aria-hidden="true" />
          </Link>
        )}
      </div>
    </header>
  );
}
