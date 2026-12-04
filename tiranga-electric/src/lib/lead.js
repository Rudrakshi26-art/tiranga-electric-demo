import { SITE } from '../data/site.js';

// Sends a form to VITE_FORM_ENDPOINT if set (Formspree, Getform, your own API).
// Otherwise opens WhatsApp to the sales number with the details filled in.
export async function submitLead(kind, data) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ kind, ...data }),
    });
    if (!res.ok) throw new Error('Request failed');
    return 'endpoint';
  }
  const lines = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
  const text = `${kind}\n${lines.join('\n')}`;
  window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  return 'whatsapp';
}
