import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useSettings, whatsappLink } from '../../context/SettingsContext.jsx';

export default function AccountOverview() {
  const { user, isAdmin } = useAuth();
  const { settings, brand } = useSettings();
  const wa = whatsappLink(settings.whatsapp, `Hello ${brand}, I have an account on your website and would like to ask about my outfit.`);
  return (
    <div>
      <h2>Welcome{user?.name ? `, ${user.name}` : ''}</h2>
      <p className="lede">
        Signed in as {user?.email}. Browse the sample styles, request the outfit you like, and continue the
        conversation with {brand} on WhatsApp to agree on fabric, fitting and price.
      </p>
      <div className="account-cards">
        <Link className="panel account-card" to="/styles">Browse sample styles</Link>
        <Link className="panel account-card" to="/request">Request a style</Link>
        {wa && <a className="panel account-card" href={wa} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>}
        {isAdmin && <Link className="panel account-card" to="/admin">Admin panel</Link>}
      </div>
      <p className="muted tiny" style={{ marginTop: '1rem' }}>
        {brand} sews custom native wear, corporate wear and wedding outfits, and handles alterations.
      </p>
    </div>
  );
}
