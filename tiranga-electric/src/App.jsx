import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Dealership from './pages/Dealership.jsx';
import FindDealer from './pages/FindDealer.jsx';
import TestRide from './pages/TestRide.jsx';
import Contact from './pages/Contact.jsx';
import RequestQuote from './pages/RequestQuote.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          <Route path="/dealership" element={<Dealership />} />
          <Route path="/find-our-dealer" element={<FindDealer />} />
          <Route path="/book-a-test-ride" element={<TestRide />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/request-a-quote" element={<RequestQuote />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
