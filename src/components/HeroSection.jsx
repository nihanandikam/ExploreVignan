import SmartImage from './SmartImage.jsx';
import { siteConfig } from '../data/campusData.js';

export default function HeroSection() {
  return (
    <section className="container hero-wrap" aria-labelledby="hero-title">
      <div className="hero">
        <SmartImage className="hero-img" src={siteConfig.heroImage} alt={siteConfig.heroAlt} loading="eager" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 id="hero-title">{siteConfig.heroTitle}</h1>
          <p>{siteConfig.heroSubtitle}</p>
        </div>
      </div>
    </section>
  );
}
