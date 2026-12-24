import { useLocation } from 'react-router-dom';
import { useSettings, whatsappLink } from '../context/SettingsContext.jsx';

export function WhatsAppIcon({ className = 'wa-icon' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3a9 9 0 0 0-7.75 13.56L3 21l4.56-1.2A9 9 0 1 0 12 3z" />
      <path d="M9 8.2c.2-.4.5-.4.8-.4h.5c.2 0 .4 0 .6.5l.7 1.7c.1.2.1.4 0 .6l-.5.6c-.1.2-.2.3 0 .6.5.9 1.3 1.6 2.2 2.1.3.2.5.1.6 0l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.2.1.4.2.4.4 0 .9-.5 1.7-1.2 2-.6.3-1.4.3-2.3 0a8.3 8.3 0 0 1-4.9-4.6c-.4-1-.4-1.9-.1-2.6.1-.3.2-.5.2-.8z" />
    </svg>
  );
}

export default function WhatsAppFloat() {
  const { settings, brand } = useSettings();
  const { pathname } = useLocation();
  if (pathname.startsWith('/admin')) return null;
  const href = whatsappLink(settings.whatsapp, `Hello ${brand}, I would like to ask about having an outfit made.`);
  if (href) {
    return (
      <a className="wa-float" href={href} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${brand} on WhatsApp`}>
        <WhatsAppIcon />
        <span className="wa-float-label">Chat on WhatsApp</span>
      </a>
    );
  }
  return (
    <a className="wa-float wa-float-pending" href="/request" aria-label="Send a style request">
      <WhatsAppIcon />
      <span className="wa-float-label">Request a style</span>
    </a>
  );
}
