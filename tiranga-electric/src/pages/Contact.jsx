import PageBanner from '../components/PageBanner.jsx';
import LeadForm from '../components/LeadForm.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { contactFields } from '../components/forms.js';
import { SITE } from '../data/site.js';

export default function Contact() {
  usePageTitle('Contact Us');
  return (
    <>
      <PageBanner title="Contact Information" />
      <section className="section">
        <div className="wrap contact-grid">
          <div className="contact-info">
            <h3>Location</h3>
            <p>{SITE.address.map((l) => <span key={l}>{l}<br /></span>)}</p>
            <h3>Contact Number</h3>
            <p><a href={`tel:${SITE.salesTel}`}>{SITE.salesPhone}</a> (Sales)<br /><a href={`tel:${SITE.serviceTel}`}>{SITE.servicePhone}</a> (Service)</p>
            <h3>Mail Address</h3>
            <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </div>
          <div className="panel">
            <h2>Contact us</h2>
            <LeadForm kind="Contact message" fields={contactFields} />
          </div>
        </div>
      </section>
    </>
  );
}
