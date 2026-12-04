import PageBanner from '../components/PageBanner.jsx';
import LeadForm from '../components/LeadForm.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { testRideFields } from '../components/forms.js';

export default function TestRide() {
  usePageTitle('Book a Test Ride');
  return (
    <>
      <PageBanner title="Book a Test Ride" />
      <section className="section">
        <div className="wrap narrow panel">
          <LeadForm kind="Test ride booking" fields={testRideFields} submitLabel="Submit" className="two-col" />
        </div>
      </section>
    </>
  );
}
