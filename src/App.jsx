import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Products from './components/Products';
import ProductModal from './components/ProductModal';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Appointment from './components/Appointment';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [preselectedService, setPreselectedService] = useState('');

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (serviceTitle) => {
    setPreselectedService(serviceTitle);
    scrollToSection('appointment');
  };

  const handleBookTryOn = () => {
    setSelectedProduct(null);
    setPreselectedService('Spectacle Prescription');
    scrollToSection('appointment');
  };

  return (
    <>
      <Navbar onNavigate={scrollToSection} />

      <main>
        <Hero onNavigate={scrollToSection} />
        <About onNavigate={scrollToSection} />
        <Services onSelectService={handleSelectService} />
        <Products onViewProduct={setSelectedProduct} />
        <WhyChooseUs />
        <Gallery />
        <Appointment preselectedService={preselectedService} />
        <Testimonials />
        <Contact />
      </main>

      <Footer onNavigate={scrollToSection} onSelectService={handleSelectService} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onBookTryOn={handleBookTryOn}
      />
    </>
  );
}

