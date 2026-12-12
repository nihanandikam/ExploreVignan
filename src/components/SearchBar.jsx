import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { categories } from '../data/campusData.js';
import { searchCampus } from '../utils/search.js';
import { getIcon } from '../utils/icons.js';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filterCat, setFilterCat] = useState('all');
  const wrapRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const results = useMemo(
    () => searchCampus(categories, query, filterCat === 'all' ? null : filterCat),
    [query, filterCat]
  );
  const showPanel = open && (query.trim().length > 0 || filterCat !== 'all');

  // Close panels when clicking outside
  useEffect(() => {
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
        setFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const reset = () => {
    setQuery('');
    setActive(-1);
    setOpen(false);
    setFilterOpen(false);
  };

  const choose = (result) => {
    navigate(result.to);
    reset();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results.length && showPanel) {
      e.preventDefault();
      choose(results[active >= 0 ? active : 0]);
    } else if (e.key === 'Escape') {
      setOpen(false);
      setFilterOpen(false);
    }
  };

  const filterLabel = filterCat === 'all' ? 'All categories' : categories.find((c) => c.id === filterCat)?.name;

  return (
    <div className="search-area" ref={wrapRef}>
      <div className="search-row-inner" role="search">
        <div className="search-field">
          <label htmlFor="site-search" className="sr-only">
            Search places, departments and offices
          </label>
          <Search className="search-icon" size={18} aria-hidden="true" />
          <input
            id="site-search"
            ref={inputRef}
            type="text"
            value={query}
            placeholder="Search places, departments, offices..."
            autoComplete="off"
            aria-expanded={showPanel}
            aria-controls="search-results"
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(-1);
              setOpen(true);
              setFilterOpen(false);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              aria-label="Clear search"
              onClick={() => {
                setQuery('');
                setActive(-1);
                inputRef.current?.focus();
              }}
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="button"
          className={`filter-btn${filterCat !== 'all' ? ' has-filter' : ''}`}
          aria-label={`Filter search by category (currently ${filterLabel})`}
          aria-expanded={filterOpen}
          aria-controls="search-filter"
          onClick={() => {
            setFilterOpen((v) => !v);
            setOpen(false);
          }}
        >
          <SlidersHorizontal size={20} aria-hidden="true" />
        </button>
      </div>

      {filterOpen && (
        <div id="search-filter" className="panel filter-panel" role="group" aria-label="Search in">
          <p className="filter-title">Search in</p>
          <div className="filter-options">
            {[{ id: 'all', name: 'All' }, ...categories].map((c) => (
              <button
                key={c.id}
                type="button"
                className={`chip chip-sm${filterCat === c.id ? ' is-active' : ''}`}
                aria-pressed={filterCat === c.id}
                onClick={() => {
                  setFilterCat(c.id);
                  setFilterOpen(false);
                  setOpen(true);
                  setActive(-1);
                }}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {showPanel && (
        <div id="search-results" className="panel search-panel">
          {results.length > 0 ? (
            <ul>
              {results.slice(0, 10).map((r, i) => {
                const Icon = getIcon(r.icon);
                return (
                  <li key={r.key}>
                    <Link
                      to={r.to}
                      className={`search-result${i === active ? ' is-active' : ''}`}
                      onClick={reset}
                      onMouseEnter={() => setActive(i)}
                    >
                      <span className="result-icon"><Icon size={18} aria-hidden="true" /></span>
                      <span className="result-text">
                        <span className="result-name">{r.name}</span>
                        <span className="result-meta">{r.categoryName}</span>
                      </span>
                      <ChevronRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="search-empty" role="status">
              No results{query.trim() ? <> for &ldquo;{query.trim()}&rdquo;</> : null}
              {filterCat !== 'all' ? <> in {filterLabel}</> : null}. Try a block name, department or office.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
