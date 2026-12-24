import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { api } from '../api/client.js';
import StyleRequestForm from '../components/StyleRequestForm.jsx';
import { Loading } from '../components/States.jsx';
import { formatStylePrice } from '../context/SettingsContext.jsx';

export default function RequestStyle() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const initialStyleId = id || params.get('style') || '';
  const [styles, setStyles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    api.getProducts()
      .then((list) => { if (alive) setStyles(list); })
      .catch(() => { if (alive) setStyles([]); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  const chosen = styles.find((s) => s.id === initialStyleId) || null;

  return (
    <div className="page request-page">
      <div className="shop-page-title">
        <h1>Request a style</h1>
        <p className="lede">
          Pick a sample style or ask for a custom design. Fill in your details and we will open a WhatsApp chat
          with the tailor so you can agree on fabric, fitting and price.
        </p>
      </div>

      <div className="request-layout">
        {loading ? (
          <Loading label="Loading styles…" />
        ) : (
          <StyleRequestForm allowPicker styles={styles} initialStyleId={initialStyleId} />
        )}

        <aside className="panel request-side">
          {chosen ? (
            <>
              {chosen.images?.[0] && <img className="request-side-img" src={chosen.images[0]} alt={chosen.name} />}
              <h3>{chosen.name}</h3>
              <p className="price">{formatStylePrice(chosen.price)}</p>
              <Link to={`/style/${chosen.id}`} className="btn btn-ghost">View this style</Link>
            </>
          ) : (
            <>
              <h3>How it works</h3>
              <ol className="request-steps">
                <li>Choose a sample style, or describe your own design.</li>
                <li>Add your size or measurements, fabric and the date you need it.</li>
                <li>Send the request and continue the chat with the tailor on WhatsApp.</li>
              </ol>
              <Link to="/styles" className="btn btn-secondary">Browse sample styles</Link>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
