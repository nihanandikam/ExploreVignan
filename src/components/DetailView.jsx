import { Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import { getIcon } from '../utils/icons.js';
import { getBlock, getBlockContents, TBD } from '../data/campusData.js';
import SmartImage from './SmartImage.jsx';
import ItemList from './ItemList.jsx';

export default function DetailView({ item, category }) {
  const parentBlock = item.blockId ? getBlock(item.blockId) : null;
  const showBlockRow = Boolean(parentBlock) || Boolean(category.showBlockRow);
  const isBlock = category.id === 'blocks';
  const contents = isBlock ? getBlockContents(item.id) : [];

  return (
    <article className="container detail-wrap">
      <div className="detail">
        <figure className="detail-media">
          <SmartImage src={item.image} alt={item.imageAlt || item.name} loading="eager" />
        </figure>

        <div className="detail-info">
          <p className="detail-category">{category.name}</p>
          <h1>{item.name}</h1>
          <p className="detail-lead">{item.description}</p>
          <p className="detail-text">{item.details}</p>

          {(item.info?.length > 0 || showBlockRow) && (
            <dl className="info-list">
              {showBlockRow && (
                <div className="info-row">
                  <dt>
                    <span className="info-icon"><Building2 size={16} aria-hidden="true" /></span>
                    Block
                  </dt>
                  <dd>
                    {parentBlock ? (
                      <Link to={`/category/blocks/${parentBlock.id}`}>
                        {parentBlock.name} ({parentBlock.description})
                      </Link>
                    ) : (
                      TBD
                    )}
                  </dd>
                </div>
              )}
              {item.info?.map((row) => {
                const Icon = getIcon(row.icon);
                return (
                  <div className="info-row" key={row.label}>
                    <dt>
                      <span className="info-icon"><Icon size={16} aria-hidden="true" /></span>
                      {row.label}
                    </dt>
                    <dd>{row.value}</dd>
                  </div>
                );
              })}
            </dl>
          )}
        </div>
      </div>

      {isBlock && (
        <section className="block-contents" aria-labelledby="contents-title">
          <h2 id="contents-title">Inside {item.name}</h2>
          {contents.length > 0 ? (
            contents.map(({ category: cat, items }) => (
              <div className="contents-group" key={cat.id}>
                <h3>{cat.name}</h3>
                <ItemList items={items} category={cat} />
              </div>
            ))
          ) : (
            <p className="empty">Nothing has been added to this block yet.</p>
          )}
        </section>
      )}
    </article>
  );
}