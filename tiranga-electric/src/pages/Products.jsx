import ProductCard from '../components/ProductCard.jsx';
import PageBanner from '../components/PageBanner.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { PRODUCTS } from '../data/products.js';

export default function Products() {
  usePageTitle('Products');
  return (
    <>
      <PageBanner title="Products" />
      <section className="section">
        <div className="wrap card-grid">
          {PRODUCTS.map((p) => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>
    </>
  );
}
