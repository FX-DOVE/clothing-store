import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client.js';
import ProductCard from '../components/ProductCard.jsx';
import Reveal from '../components/Reveal.jsx';
import { WhatsAppIcon } from '../components/WhatsAppFloat.jsx';
import { Loading, ErrorState } from '../components/States.jsx';
import { useSettings, whatsappLink } from '../context/SettingsContext.jsx';

const px = (id, w = 1000) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const STEPS = [
  ['01', 'Browse the collection', 'Explore our gallery of native, corporate, wedding and everyday styles for men, women and children.'],
  ['02', 'Request your style', 'Tap “Request this style” and share your size or measurements, preferred fabric and the date you need it.'],
  ['03', 'Chat with us on WhatsApp', 'Your request opens a WhatsApp chat with Vins Fashion to confirm fabric, fitting and price.'],
];

const SERVICES = [
  ['Native wear', 'Agbada, senator wear, kaftans and native two-piece sets, cut generously and finished with fine embroidery.', px(37283126, 800)],
  ['Corporate wear', 'Suits, shirts, blazers and office dresses with sharp lines and a clean, professional finish.', px(34687894, 800)],
  ['Wedding & aso-ebi', 'Traditional wedding attire for couples, families and aso-ebi groups, coordinated to perfection.', px(37967789, 800)],
  ['Alterations', 'Adjustments, resizing and repairs so the clothes you love fit the way they should.', px(31762170, 800)],
];

const WHY = [
  ['Made to your measure', 'Every outfit is cut to your own measurements, never off the rack.'],
  ['Fine finishing', 'Careful stitching, crisp lines and neat embroidery on every seam.'],
  ['Your fabric, your way', 'Choose your fabric and colour, or send us a style you love and we will recreate it.'],
  ['Easy WhatsApp ordering', 'Request a style in seconds and talk directly with the tailor about every detail.'],
];

const PROMISES = [
  ['A personal fitting conversation', 'We listen to how you want to look and feel before a single cut is made.'],
  ['Honest pricing', 'You get a clear price on WhatsApp before work begins, with no surprises.'],
  ['Respect for your occasion', 'From a boardroom meeting to a traditional wedding, each piece is made for its moment.'],
  ['Care from first message to final stitch', 'We keep you updated and make adjustments so your outfit fits beautifully.'],
];

const CATEGORY_IMAGES = {
  men: px(34362606, 800),
  women: px(38171942, 800),
  kids: px(33998689, 800),
  traditional: px(37550056, 800),
  corporate: px(34687894, 800),
};

function SectionHead({ eyebrow, title, link, linkLabel }) {
  return (
    <Reveal className="section-head luxe-head">
      <div>
        {eyebrow && <p className="eyebrow gold-eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {link && <Link to={link} className="head-link">{linkLabel}</Link>}
    </Reveal>
  );
}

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

  const wa = whatsappLink(settings.whatsapp, `Hello ${brand}, I would like to ask about having an outfit made.`);
  const ChatTag = wa ? 'a' : Link;
  const chatProps = wa ? { href: wa, target: '_blank', rel: 'noopener noreferrer' } : { to: '/request' };

  return (
    <div className="page home luxe-home">
      <section className="hero-luxe">
        <div className="hero-luxe-inner">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow hero-anim" style={{ '--d': '0ms' }}>
              <span className="hero-eyebrow-line" aria-hidden="true" />
              {brand} · Nigerian fashion house
            </p>
            <h1 className="hero-title">
              <span className="hero-line"><span className="hero-anim" style={{ '--d': '120ms' }}>Bespoke tailoring,</span></span>
              <span className="hero-line"><span className="hero-anim hero-italic" style={{ '--d': '260ms' }}>made to measure.</span></span>
            </h1>
            <p className="hero-lede hero-anim" style={{ '--d': '420ms' }}>
              {settings.tagline && settings.tagline !== 'Bespoke tailoring, made to measure' ? `${settings.tagline}. ` : ''}
              Native wear, agbada, senator sets, ankara gowns, corporate suits and wedding outfits, cut to your
              measurements and finished with care. Choose a style you love and request it on WhatsApp.
            </p>
            <div className="hero-actions hero-anim" style={{ '--d': '560ms' }}>
              <Link className="btn btn-gold" to="/styles">Browse styles</Link>
              <ChatTag className="btn btn-outline-light" {...chatProps}>
                <WhatsAppIcon className="wa-icon wa-icon-inline" /> Chat on WhatsApp
              </ChatTag>
            </div>
            <ul className="hero-points hero-anim" style={{ '--d': '700ms' }}>
              <li>Made to measure</li>
              <li>Native &amp; contemporary</li>
              <li>Wedding &amp; aso-ebi</li>
            </ul>
          </div>

          <div className="hero-collage" aria-hidden="true">
            <figure className="collage-item collage-main hero-img" style={{ '--d': '200ms' }}>
              <img src={px(37283126, 1100)} alt="" fetchPriority="high" />
            </figure>
            <figure className="collage-item collage-top hero-img" style={{ '--d': '380ms' }}>
              <img src={px(38171942, 800)} alt="" />
            </figure>
            <figure className="collage-item collage-bottom hero-img" style={{ '--d': '520ms' }}>
              <img src={px(37967789, 800)} alt="" />
            </figure>
            <div className="collage-badge hero-img" style={{ '--d': '700ms' }}>
              <img src="/logo-mark.svg" alt="" width="200" height="200" />
            </div>
          </div>
        </div>
        <div className="hero-marquee" aria-hidden="true">
          <div className="hero-marquee-track">
            {[0, 1].map((k) => (
              <span key={k} className="hero-marquee-group">
                {['Agbada', 'Senator wear', 'Kaftan', 'Ankara gowns', 'Iro & Buba', 'Corporate suits', 'Bridal attire', 'Aso-ebi', 'Alterations'].map((t) => (
                  <span key={t} className="hero-marquee-item">{t}<i>✦</i></span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {loading ? (
        <Loading label="Loading styles…" />
      ) : error ? (
        <ErrorState message={error} onRetry={load} />
      ) : (
        <>
          <section className="section luxe-section">
            <SectionHead eyebrow="The collections" title="Styles by category" />
            <div className="cat-grid">
              {categories.map((c, i) => (
                <Reveal key={c.id} delay={i * 90} className="cat-reveal">
                  <Link to={`/styles?category=${c.id}`} className="cat-card">
                    <img src={CATEGORY_IMAGES[c.id] || px(37283126, 800)} alt="" loading="lazy" />
                    <span className="cat-card-shade" aria-hidden="true" />
                    <span className="cat-card-text">
                      <span className="cat-card-name">{c.name}</span>
                      <span className="cat-card-desc">{c.description}</span>
                      <span className="cat-card-link">Explore →</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="section luxe-section">
            <SectionHead eyebrow="Handpicked" title="Featured sample styles" link="/styles" linkLabel="View all styles" />
            <div className="product-grid">
              {featured.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 90} className="card-reveal">
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </section>
        </>
      )}

      <section className="section luxe-section how-section">
        <SectionHead eyebrow="Simple & personal" title="How it works" />
        <div className="steps-grid luxe-steps">
          {STEPS.map(([n, title, text], i) => (
            <Reveal key={n} delay={i * 120} className="step-card luxe-step">
              <span className="step-number">{n}</span>
              <h3>{title}</h3>
              <p>{text.replace('Vins Fashion', brand)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section luxe-section">
        <SectionHead eyebrow="What we sew" title="Tailoring services" />
        <div className="service-grid">
          {SERVICES.map(([title, text, img], i) => (
            <Reveal key={title} delay={i * 100} className="service-card">
              <div className="service-media"><img src={img} alt="" loading="lazy" /></div>
              <div className="service-body">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section luxe-section why-section">
        <div className="why-grid">
          <Reveal className="why-media">
            <img src={px(33714509, 1000)} alt="Burgundy agbada with cap, tailored by Vins Fashion" loading="lazy" />
            <div className="why-media-frame" aria-hidden="true" />
          </Reveal>
          <div className="why-copy">
            <Reveal>
              <p className="eyebrow gold-eyebrow">Why choose us</p>
              <h2>Craftsmanship you can feel in every stitch</h2>
              <p className="why-lede">
                At {brand}, tailoring is personal. We combine traditional Nigerian style with a precise,
                modern finish, so every outfit looks like it was made for you, because it was.
              </p>
            </Reveal>
            <div className="why-list">
              {WHY.map(([title, text], i) => (
                <Reveal key={title} delay={i * 90} className="why-item">
                  <span className="why-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" /></svg>
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section luxe-section promise-section">
        <SectionHead eyebrow="Our commitment" title="What we promise" />
        <div className="promise-grid">
          {PROMISES.map(([title, text], i) => (
            <Reveal key={title} delay={i * 100} className="promise-card">
              <span className="promise-quote" aria-hidden="true">“</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal as="section" className="cta-band">
        <div className="cta-band-inner">
          <img className="cta-mark" src="/logo-mark.svg" alt="" width="200" height="200" loading="lazy" />
          <p className="eyebrow gold-eyebrow">Your outfit starts here</p>
          <h2>Have a style in mind?</h2>
          <p>Send us your request and continue the conversation on WhatsApp. We will help you choose fabric, confirm your measurements and agree on the details.</p>
          <div className="hero-actions cta-actions">
            <ChatTag className="btn btn-gold" {...chatProps}>
              <WhatsAppIcon className="wa-icon wa-icon-inline" /> Chat on WhatsApp
            </ChatTag>
            <Link className="btn btn-outline-light" to="/styles">Browse styles</Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
