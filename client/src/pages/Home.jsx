import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import ProductCard from '../components/ProductCard.jsx';
import { Loading, ErrorState } from '../components/States.jsx';
import { useSettings, whatsappLink } from '../context/SettingsContext.jsx';

const STEPS = [
  ['1', 'Browse the samples', 'Look through our gallery of native, corporate, wedding and everyday styles for men, women and children.'],
  ['2', 'Request the style you like', 'Tap “Request this style”, share your size or measurements, preferred fabric and the date you need it.'],
  ['3', 'Chat with the tailor on WhatsApp', 'Your request opens a WhatsApp chat with the tailor to confirm fabric, fitting and price.'],
];

const SERVICES = [
  ['Custom native wear', 'Agbada, senator wear, kaftans and native two-piece sets cut to your measurements.'],
  ['Corporate wear', 'Suits, shirts, blazers and office dresses with a clean, professional finish.'],
  ['Wedding outfits', 'Traditional wedding attire for couples, families and aso-ebi groups.'],
  ['Alterations', 'Adjustments, resizing and repairs so your clothes fit the way they should.'],
];

export default function Home() {
  const { settings, brand } = useSettings();
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [products, cats] = await Promise.all([api.getProducts(), api.getCategories()]);
      const feat = products.filter((p) => p.featured);
      setFeatured((feat.length ? feat : products).slice(0, 8));
      setCategories(cats);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return <Loading label="Loading styles…" />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  const wa = whatsappLink(settings.whatsapp, `Hello ${brand}, I would like to ask about having an outfit made.`);

  return (
    <div className="page home">
      <section className="hero">
        <p className="eyebrow">{brand}</p>
        <h1>Custom tailoring in Nigeria: native wear, corporate wear and wedding outfits</h1>
        <p className="lede">
          {settings.tagline || 'Custom native wear, corporate wear and wedding outfits, sewn to your measurements.'}
          {' '}Browse our sample styles, pick the one you like, and send your request straight to the tailor on WhatsApp.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/styles">Browse sample styles</Link>
          {wa ? (
            <a className="btn btn-secondary" href={wa} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          ) : (
            <Link className="btn btn-secondary" to="/request">Request a style</Link>
          )}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Styles by category</h2>
        </div>
        <div className="category-grid">
          {categories.map((c) => (
            <Link key={c.id} to={`/styles?category=${c.id}`} className="category-card">
              <h3>{c.name}</h3>
              <p>{c.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Featured sample styles</h2>
          <Link to="/styles">View all</Link>
        </div>
        <div className="product-grid">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>How it works</h2>
        </div>
        <div className="steps-grid">
          {STEPS.map(([n, title, text]) => (
            <div key={n} className="panel step-card">
              <span className="step-number">{n}</span>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Tailoring services</h2>
        </div>
        <div className="category-grid">
          {SERVICES.map(([title, text]) => (
            <div key={title} className="category-card">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
