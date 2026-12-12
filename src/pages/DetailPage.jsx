import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import DetailView from '../components/DetailView.jsx';
import NotFound from './NotFound.jsx';
import { getCategory, getSubcategory } from '../data/campusData.js';

export default function DetailPage() {
  const { categoryId, subId } = useParams();
  const category = getCategory(categoryId);
  const item = getSubcategory(categoryId, subId);

  useEffect(() => {
    if (item) document.title = `${item.name} | Explore Vignan`;
  }, [item]);

  if (!category || !item) return <NotFound />;
  return <DetailView item={item} category={category} />;
}
