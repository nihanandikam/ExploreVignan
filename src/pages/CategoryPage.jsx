import { useEffect } from 'react';
import ItemList from '../components/ItemList.jsx';
import NotFound from './NotFound.jsx';
import { useParams } from 'react-router-dom';
import { getCategory } from '../data/campusData.js';

export default function CategoryPage() {
  const { categoryId } = useParams();
  const category = getCategory(categoryId);

  useEffect(() => {
    if (category) document.title = `${category.name} | Explore Vignan`;
  }, [category]);

  if (!category) return <NotFound />;

  return (
    <div className="container list-section">
      <header className="category-head">
        <h1>{category.name}</h1>
        <p>{category.description}</p>
      </header>
      {category.subcategories.length > 0 ? (
        <ItemList items={category.subcategories} category={category} />
      ) : (
        <p className="empty">Places in this category will be added soon.</p>
      )}
    </div>
  );
}
