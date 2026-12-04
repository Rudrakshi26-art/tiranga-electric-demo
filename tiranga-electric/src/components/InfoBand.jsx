import { Link } from 'react-router-dom';
import LeadForm from './LeadForm.jsx';
import { infoFields } from './forms.js';

export default function InfoBand({ product }) {
  return (
    <section className="info-band">
      <div className="wrap info-grid">
        <div>
          <h2>Get Information</h2>
          <p>Ask about the {product.name}: battery options, price, delivery or a test ride.</p>
          <Link to="/book-a-test-ride" className="btn btn-light">Take a Test Drive</Link>
        </div>
        <div className="panel">
          <LeadForm kind={`Request information: ${product.name}`} fields={infoFields} hidden={{ Model: product.name }} submitLabel="Request Information" />
        </div>
      </div>
    </section>
  );
}
