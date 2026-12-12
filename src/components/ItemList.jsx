import SubcategoryCard from './SubcategoryCard.jsx';

export default function ItemList({ items, category }) {
  return (
    <div className="item-list">
      {items.map((item) => (
        <SubcategoryCard key={item.id} item={item} category={category} />
      ))}
    </div>
  );
}
