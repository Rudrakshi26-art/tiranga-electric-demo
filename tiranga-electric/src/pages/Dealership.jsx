import PageBanner from '../components/PageBanner.jsx';
import LeadForm from '../components/LeadForm.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { dealershipFields } from '../components/forms.js';

export default function Dealership() {
  usePageTitle('Become our Dealer');
  return (
    <>
      <PageBanner title="Dealership Form" />
      <section className="section">
        <div className="wrap narrow panel">
          <LeadForm kind="Dealership enquiry" fields={dealershipFields} className="two-col" />
        </div>
      </section>
    </>
  );
}
