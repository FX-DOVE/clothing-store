import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/client.js';
import ProductCard from '../components/ProductCard.jsx';
import { Loading, ErrorState, EmptyState } from '../components/States.jsx';

export default function Styles() {
  const [params, setParams] = useSearchParams();
  const [styles, setStyles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const category = params.get('category') || '';
  const q = params.get('q') || '';
  const sort = params.get('sort') || '';

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [list, cats] = await Promise.all([api.getProducts({ category, q, sort }), api.getCategories()]);
      setStyles(list);
      setCategories(cats);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [category, q, sort]);

  const title = useMemo(() => {
    if (q) return `Styles matching “${q}”`;
    const c = categories.find((x) => x.id === category);
    if (c) return `${c.name} styles`;
    return 'Sample styles';
  }, [q, category, categories]);

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (!value) next.delete(key);
    else next.set(key, value);
    setParams(next);
  };

  return (
    <div className="page shop styles-page">
      <div className="shop-page-title">
        <h1>{title}</h1>
        <p className="lede">Choose a style you like and request it from the tailor. Every outfit is sewn to your measurements.</p>
      </div>

      <div className="style-filters" role="tablist" aria-label="Style categories">
        <button type="button" className={`chip ${!category ? 'selected' : ''}`} onClick={() => setParam('category', '')}>All</button>
        {categories.map((c) => (
          <button key={c.id} type="button" className={`chip ${category === c.id ? 'selected' : ''}`} onClick={() => setParam('category', c.id)}>
            {c.name}
          </button>
        ))}
      </div>

      <div className="shop-toolbar">
        <p className="results-count">
          {loading ? 'Loading…' : `${styles.length} style${styles.length === 1 ? '' : 's'}`}
        </p>
        <label className="field sort-field">
          <span className="sr-only">Sort</span>
          <select value={sort} onChange={(e) => setParam('sort', e.target.value)}>
            <option value="">Featured</option>
            <option value="name">Name</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>

      {loading ? (
        <Loading label="Loading styles…" />
      ) : error ? (
        <ErrorState message={error} onRetry={load} />
      ) : styles.length === 0 ? (
        <EmptyState
          title="No styles found"
          message="Try another category or search term."
          action={<button type="button" className="btn btn-secondary" onClick={() => setParams(new URLSearchParams())}>Show all styles</button>}
        />
      ) : (
        <div className="product-grid">
          {styles.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
