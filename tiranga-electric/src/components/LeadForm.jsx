import { useState } from 'react';
import { submitLead } from '../lib/lead.js';
import { STATES } from '../data/site.js';

/* One form component drives every form on the site.
   field: { name, label, type: text|tel|email|number|select|textarea|segment, options, required, full } */
export default function LeadForm({ kind, fields, submitLabel = 'Send now', hidden = {}, className = '' }) {
  const [status, setStatus] = useState('idle');
  const [via, setVia] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = { ...hidden };
    new FormData(form).forEach((v, k) => { data[k] = v; });
    setStatus('sending');
    try {
      setVia(await submitLead(kind, data));
      setStatus('ok');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className={`lead-form ${className}`} onSubmit={onSubmit}>
      {fields.map((f) => (
        <label key={f.name} className={`field ${f.full ? 'full' : ''}`}>
          <span>{f.label}{f.required !== false && ' *'}</span>
          {f.type === 'textarea' ? (
            <textarea name={f.name} rows={4} required={f.required !== false} />
          ) : f.type === 'select' ? (
            <select name={f.name} required={f.required !== false} defaultValue="">
              <option value="" disabled>{f.placeholder || `Select ${f.label}`}</option>
              {(f.options === 'states' ? STATES : f.options).map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : f.type === 'segment' ? (
            <span className="segment">
              {f.options.map((o, i) => (
                <label key={o}><input type="radio" name={f.name} value={o} defaultChecked={i === 0} /><b>{o}</b></label>
              ))}
            </span>
          ) : (
            <input name={f.name} type={f.type || 'text'} required={f.required !== false} />
          )}
        </label>
      ))}
      <div className="field full">
        <button className="btn btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : submitLabel}
        </button>
      </div>
      <div className="field full" aria-live="polite">
        {status === 'ok' && (
          <p className="notice ok">
            {via === 'whatsapp'
              ? 'WhatsApp opened with your details. Press send there to finish.'
              : 'Your message was successfully sent!'}
          </p>
        )}
        {status === 'error' && <p className="notice err">Oops! There is something wrong. Please try again.</p>}
      </div>
    </form>
  );
}
