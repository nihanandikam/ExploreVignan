import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection.jsx';
import ItemList from '../components/ItemList.jsx';
import { categories, siteConfig } from '../data/campusData.js';

const PREVIEW_COUNT = 4;

export default function Home() {
  useEffect(() => {
    document.title = siteConfig.name;
  }, []);

  return (
    <>
      <HeroSection />
      <section className="container intro">
        <p>{siteConfig.intro}</p>
      </section>
      {categories.map((cat) => (
        <section key={cat.id} className="container list-section" aria-labelledby={`sec-${cat.id}`}>
          <div className="section-head">
            <h2 id={`sec-${cat.id}`}>{cat.name}</h2>
            <Link to={`/category/${cat.id}`} className="view-all">
              View all{cat.subcategories.length > PREVIEW_COUNT ? ` (${cat.subcategories.length})` : ''}
            </Link>
          </div>
          <ItemList items={cat.subcategories.slice(0, PREVIEW_COUNT)} category={cat} />
        </section>
      ))}
    </>
  );
}
