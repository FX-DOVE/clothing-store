import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client.js';
import ProductCard from '../components/ProductCard.jsx';
import ProductImageGallery from '../components/ProductImageGallery.jsx';
import StyleRequestForm from '../components/StyleRequestForm.jsx';
import { Loading, ErrorState } from '../components/States.jsx';
import { formatStylePrice, useSettings } from '../context/SettingsContext.jsx';

const CATEGORY_LABELS = { men: 'Men', women: 'Women', kids: 'Kids', traditional: 'Traditional', corporate: 'Corporate' };

export default function StyleDetail() {
  const { id } = useParams();
  const { brand } = useSettings();
  const [style, setStyle] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const p = await api.getProduct(id);
      setStyle(p);
      document.title = `${p.name} | ${brand}`;
      try {
        const all = await api.getProducts();
        setRelated(
          all
            .filter((x) => x.id !== p.id && (x.category === p.category || (x.tags || []).some((t) => (p.tags || []).includes(t))))
            .slice(0, 4)
        );
      } catch {
        setRelated([]);
      }
    } catch (e) {
      setError(e.status === 404 ? 'This style could not be found.' : e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <Loading label="Loading style…" />;
  if (error) {
    return (
      <div className="page">
        <ErrorState message={error} onRetry={load} />
        <Link className="btn btn-secondary" to="/styles">Back to sample styles</Link>
      </div>
    );
  }
  if (!style) return null;

  const images = (style.images || []).filter(Boolean);
  const tags = Array.from(new Set([style.category, ...(style.tags || [])].filter(Boolean)));

  return (
    <div className="page style-detail">
      <nav className="breadcrumbs tiny muted" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to="/styles">Sample styles</Link> / <span>{style.name}</span>
      </nav>

      <div className="pdp-grid style-detail-grid">
        <div>
          {images.length ? (
            <ProductImageGallery key={style.id} images={images} alt={style.name} />
          ) : (
            <div className="style-card-placeholder style-detail-placeholder">Photo coming soon</div>
          )}
        </div>

        <div className="pdp-info">
          {tags.length > 0 && (
            <div className="style-tags">
              {tags.map((t) => (
                <Link key={t} to={`/styles?category=${t}`} className="chip">{CATEGORY_LABELS[t] || t}</Link>
              ))}
            </div>
          )}
          <h1>{style.name}</h1>
          <div className="price-row">
            <span className="price style-price">{formatStylePrice(style.price)}</span>
          </div>
          {style.description && <p className="style-description">{style.description}</p>}
          {(style.colors || []).length > 0 && (
            <p className="tiny muted">Available colours: {style.colors.join(', ')}</p>
          )}
          <ul className="style-points">
            <li>Sewn to your measurements by {brand}</li>
            <li>Fabric and colour can be changed to suit you</li>
            <li>Final price is confirmed with the tailor on WhatsApp</li>
          </ul>
          <a className="btn btn-primary" href="#request-style">Request this style</a>
        </div>
      </div>

      <section id="request-style" className="section request-section">
        <StyleRequestForm style={style} />
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>More styles you may like</h2>
            <Link to="/styles">View all</Link>
          </div>
          <div className="product-grid">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
