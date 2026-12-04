import PageBanner from '../components/PageBanner.jsx';
import QuoteSection from '../components/QuoteSection.jsx';
import usePageTitle from '../hooks/usePageTitle.js';

export default function RequestQuote() {
  usePageTitle('Request a Quote');
  return (<><PageBanner title="Request a Quote" /><QuoteSection id="form" /></>);
}
