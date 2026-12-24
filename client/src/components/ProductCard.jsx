import { Link } from 'react-router-dom';
import { formatStylePrice } from '../context/SettingsContext.jsx';

const CATEGORY_LABELS = {
  men: 'Men',
  women: 'Women',
  kids: 'Kids',
  traditional: 'Traditional',
  corporate: 'Corporate',
};

export default function ProductCard({ product }) {
  const img = product.images?.[0];
  return (
    <article className="product-card style-card">
      <Link to={`/style/${product.id}`} className="product-card-link">
        <div className="product-card-media">
          {img ? (
            <img src={img} alt={product.name} loading="lazy" />
          ) : (
            <div className="style-card-placeholder" aria-hidden="true">Photo coming soon</div>
          )}
        </div>
        <div className="product-card-body">
          <p className="product-brand">{CATEGORY_LABELS[product.category] || product.category}</p>
          <h3 className="product-name">{product.name}</h3>
          <div className="price-row">
            <span className="price">{formatStylePrice(product.price)}</span>
          </div>
        </div>
      </Link>
      <Link to={`/request/${product.id}`} className="btn btn-secondary btn-block style-card-cta">Request this style</Link>
    </article>
  );
}
