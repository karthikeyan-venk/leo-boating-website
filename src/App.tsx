import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingModal } from './components/BookingModal';
import { ContactSection } from './components/ContactSection';
import { DestinationsSection } from './components/DestinationsSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LightboxModal } from './components/LightboxModal';
import { MobileBookingBar } from './components/MobileBookingBar';
import { PackagesSection } from './components/PackagesSection';
import { PromoPosterSection } from './components/PromoPosterSection';
import { PromoVideoSection } from './components/PromoVideoSection';
import { GALLERY_ITEMS } from './data/gallery';
import type { GalleryItem } from './types';

export default function App() {
  const [bookingState, setBookingState] = useState<{
    open: boolean;
    packageId?: string;
    note?: string;
  }>({ open: false });

  const [lightboxState, setLightboxState] = useState<{
    items: GalleryItem[];
    index: number | null;
  }>({ items: [], index: null });

  const openBooking = useCallback((presetNote?: string, packageId?: string) => {
    setBookingState({ open: true, note: presetNote, packageId });
  }, []);

  const closeBooking = useCallback(() => {
    setBookingState((prev) => ({ ...prev, open: false }));
  }, []);

  const openLightbox = useCallback((items: GalleryItem[], initialIndex: number) => {
    setLightboxState({ items, index: initialIndex });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, index: null }));
  }, []);

  const enlargePoster = useCallback(() => {
    const posterIndex = GALLERY_ITEMS.findIndex((item) => item.isPoster);
    if (posterIndex >= 0) {
      setLightboxState({ items: GALLERY_ITEMS, index: posterIndex });
    }
  }, []);

  return (
    <div className="min-h-screen bg-white text-navy-950">
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-orange-600 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Header onOpenBooking={openBooking} />

      <main id="main-content">
        <Hero onOpenBooking={openBooking} />
        <AboutSection />
        <DestinationsSection onOpenBooking={openBooking} />
        <PromoPosterSection
          onEnlargePoster={enlargePoster}
          onOpenBooking={openBooking}
        />
        <PackagesSection onOpenBooking={openBooking} />
        <GallerySection onOpenLightbox={openLightbox} />
        <PromoVideoSection onOpenBooking={openBooking} />
        <ContactSection onOpenBooking={openBooking} />
      </main>

      <Footer />
      <MobileBookingBar onOpenBooking={openBooking} />

      <BookingModal
        isOpen={bookingState.open}
        initialPackageId={bookingState.packageId}
        initialNote={bookingState.note}
        onClose={closeBooking}
      />

      <LightboxModal
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onChangeIndex={(nextIndex) =>
          setLightboxState((prev) => ({ ...prev, index: nextIndex }))
        }
        onClose={closeLightbox}
      />
    </div>
  );
}
