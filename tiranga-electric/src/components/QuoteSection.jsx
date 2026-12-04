import LeadForm from './LeadForm.jsx';
import { quoteFields } from './forms.js';
import { SITE } from '../data/site.js';

export default function QuoteSection({ id = 'quote' }) {
  return (
    <section className="quote" id={id}>
      <div className="wrap quote-grid">
        <div className="quote-copy">
          <h2>Request a quote</h2>
          <p>Choose the model, battery and how you plan to use it. Our sales team will get back to you by phone or email.</p>
          <p className="quote-call">Prefer to talk? Call sales on <a href={`tel:${SITE.salesTel}`}>{SITE.salesPhone}</a>.</p>
        </div>
        <div className="panel">
          <LeadForm kind="Request a quote" fields={quoteFields()} submitLabel="Submit Request" className="two-col" />
        </div>
      </div>
    </section>
  );
}
