import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client.js';

export const DEFAULT_BRAND = 'Tailor Studio';

const FALLBACK = {
  businessName: DEFAULT_BRAND,
  tagline: 'Custom native wear, corporate wear and wedding outfits, sewn to your measurements',
  whatsapp: '',
  location: '',
  instagram: '',
};

const SettingsContext = createContext(null);

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    const m = selector.match(/\[(name|property)="([^"]+)"\]/);
    if (m) el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(FALLBACK);
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const data = await api.getSettings();
      setSettings({ ...FALLBACK, ...data, businessName: (data.businessName || '').trim() || DEFAULT_BRAND });
    } catch {
      /* keep fallback brand */
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  useEffect(() => {
    const brand = settings.businessName || DEFAULT_BRAND;
    const title = `${brand} | Tailor for Native, Corporate & Wedding Outfits in Nigeria`;
    const desc = `${brand}: a professional tailor in Nigeria sewing custom native wear, agbada, senator wear, ankara styles, corporate wear and wedding outfits to your measurements. Browse sample styles and request yours on WhatsApp.`;
    document.title = title;
    setMeta('meta[name="description"]', 'content', desc);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', desc);
    setMeta('meta[property="og:site_name"]', 'content', brand);
  }, [settings.businessName]);

  const value = useMemo(
    () => ({ settings, loaded, refresh, brand: settings.businessName || DEFAULT_BRAND }),
    [settings, loaded, refresh]
  );
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}

/** Build a wa.me link, or null when no WhatsApp number is configured. */
export function whatsappLink(number, message) {
  const digits = String(number || '').replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

export function formatStylePrice(price) {
  if (price == null || price === '' || Number.isNaN(Number(price)) || Number(price) <= 0) return 'Price on request';
  return `Starting from ₦${Number(price).toLocaleString('en-NG')}`;
}
