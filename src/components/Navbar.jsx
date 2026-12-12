import { Link, NavLink } from 'react-router-dom';
import { categories } from '../data/campusData.js';

export default function Navbar() {
  return (
    <nav className="categories" aria-label="Campus categories">
      <div className="container">
        <div className="categories-head">
          <p className="categories-title">Categories</p>
          <Link to="/" className="view-all">View all</Link>
        </div>
        <ul className="chips">
          {categories.map((cat) => (
            <li key={cat.id}>
              <NavLink
                to={`/category/${cat.id}`}
                className={({ isActive }) => `chip${isActive ? ' is-active' : ''}`}
              >
                {cat.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
