import { useCallback, useState } from 'react';
import AboutSection from './components/AboutSection';
import BackToTop from './components/BackToTop';
import BookingSection from './components/BookingSection';
import ContactSection from './components/ContactSection';
import FleetSection from './components/FleetSection';
import Footer from './components/Footer';
import GallerySection from './components/GallerySection';
import Hero from './components/Hero';
import LightboxModal from './components/LightboxModal';
import Navbar from './components/Navbar';
import OverviewSection from './components/OverviewSection';
import ServicesSection from './components/ServicesSection';
import { FLEET_PHOTOS, FleetPhoto, ServiceOption } from './data/fleetData';

export default function App() {
  const [preselectedService, setPreselectedService] =
    useState<ServiceOption | null>(null);
  const [selectionTimestamp, setSelectionTimestamp] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollToBooking = useCallback((service?: ServiceOption) => {
    if (service) {
      setPreselectedService(service);
      setSelectionTimestamp(Date.now());
    }
    const bookingEl = document.getElementById('booking');
    bookingEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleOpenLightbox = useCallback((photo: FleetPhoto) => {
    const idx = FLEET_PHOTOS.findIndex((item) => item.id === photo.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#051634]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#EFAA0A] focus:px-4 focus:py-2 focus:font-heading focus:text-sm focus:font-bold focus:text-[#051634]"
      >
        Skip to main content
      </a>

      <Navbar onRequestQuote={() => scrollToBooking()} />

      <main id="main-content">
        <Hero
          onRequestQuote={() => scrollToBooking()}
          onOpenLightbox={handleOpenLightbox}
        />

        <OverviewSection
          onSelectService={(service) => scrollToBooking(service)}
        />

        <AboutSection
          onRequestQuote={() => scrollToBooking()}
          onOpenLightbox={handleOpenLightbox}
        />

        <FleetSection
          onSelectService={(service) => scrollToBooking(service)}
          onOpenLightbox={handleOpenLightbox}
        />

        <ServicesSection
          onSelectService={(service) => scrollToBooking(service)}
          onRequestQuote={() => scrollToBooking()}
        />

        <GallerySection onOpenLightbox={handleOpenLightbox} />

        <BookingSection
          preselectedService={preselectedService}
          selectionTimestamp={selectionTimestamp}
        />

        <ContactSection onRequestQuote={() => scrollToBooking()} />
      </main>

      <Footer />
      <BackToTop />

      <LightboxModal
        photos={FLEET_PHOTOS}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </div>
  );
}
