import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import SmartImage from './SmartImage.jsx';
import { getPrimaryMeta } from '../utils/meta.js';

// A list row: photo on the left, name, short description and key detail on the right.
export default function SubcategoryCard({ item, category }) {
  const meta = getPrimaryMeta(item);
  return (
    <Link to={`/category/${category.id}/${item.id}`} className="row">
      <SmartImage className="row-thumb" src={item.thumbnail || item.image} alt="" />
      <span className="row-body">
        <span className="row-title">{item.name}</span>
        <span className="row-desc">{item.description}</span>
        <span className="row-meta">{meta || 'View details'}</span>
      </span>
      <span className="row-go" aria-hidden="true"><ChevronRight size={16} /></span>
    </Link>
  );
}
