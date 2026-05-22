import { ReactLenis } from 'lenis/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedCategories from './components/FeaturedCategories';
import FeaturedProducts from './components/FeaturedProducts';
import NewArrivals from './components/NewArrivals';
import AboutBrand from './components/AboutBrand';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import CartDrawer from './components/CartDrawer';
import CheckoutOverlay from './components/CheckoutOverlay';
import { CartProvider } from './context/CartContext';

export default function App() {
  return (
    <CartProvider>
      <ReactLenis root>
        <div className="bg-[#FAF9F6] min-h-screen text-[#111111] font-sans selection:bg-[#C5A880] selection:text-white">
          <ScrollProgress />
          <Navbar />
          <CartDrawer />
          <CheckoutOverlay />
          <main>
            <Hero />
            <FeaturedCategories />
            <NewArrivals />
            <FeaturedProducts />
            <AboutBrand />
            <Testimonials />
            <Newsletter />
          </main>
          <Footer />
        </div>
      </ReactLenis>
    </CartProvider>
  );
}
