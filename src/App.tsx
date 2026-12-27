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
import { WaveDivider } from './components/WaveDivider';
import { GALLERY_ITEMS } from './data/gallery';
import type { GalleryItem } from './types';

export default function App() {
  const [bookingState, setBookingState] = useState<{
    open: boolean;
    packageId?: string;
    note?: string;
    members?: string;
  }>({ open: false });

  const [lightboxState, setLightboxState] = useState<{
    items: GalleryItem[];
    index: number | null;
  }>({ items: [], index: null });

  const openBooking = useCallback(
    (presetNote?: string, packageId?: string, presetMembers?: string) => {
      setBookingState({
        open: true,
        note: presetNote,
        packageId,
        members: presetMembers,
      });
    },
    []
  );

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
    <div className="min-h-screen bg-canvas text-navy-950">
      <a
        href="#main-content"
        className="visually-hidden focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-vermilion-600 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Header onOpenBooking={openBooking} />

      <main id="main-content">
        <Hero onOpenBooking={openBooking} onEnlargePoster={enlargePoster} />
        <WaveDivider topColor="#032230" bottomColor="#ffffff" crestTint="#38a8bf" />
        <AboutSection />
        <WaveDivider topColor="#ffffff" bottomColor="#d8edf2" crestTint="#a8e2ec" flip />
        <DestinationsSection onOpenBooking={openBooking} />
        <WaveDivider topColor="#d8edf2" bottomColor="#06384b" crestTint="#0b7a96" tall />
        <PromoPosterSection
          onEnlargePoster={enlargePoster}
          onOpenBooking={openBooking}
        />
        <WaveDivider topColor="#032230" bottomColor="#ecf6f8" crestTint="#7ad0df" flip tall />
        <PackagesSection onOpenBooking={openBooking} />
        <WaveDivider topColor="#ecf6f8" bottomColor="#ffffff" crestTint="#b4d5dd" />
        <GallerySection onOpenLightbox={openLightbox} />
        <WaveDivider topColor="#ffffff" bottomColor="#d8edf2" crestTint="#a8e2ec" flip />
        <PromoVideoSection onOpenBooking={openBooking} />
        <WaveDivider topColor="#d8edf2" bottomColor="#ffffff" crestTint="#a8e2ec" />
        <ContactSection onOpenBooking={openBooking} />
        <WaveDivider topColor="#ffffff" bottomColor="#032230" crestTint="#0b7a96" flip tall />
      </main>

      <Footer />
      <MobileBookingBar onOpenBooking={openBooking} />

      <BookingModal
        isOpen={bookingState.open}
        initialPackageId={bookingState.packageId}
        initialNote={bookingState.note}
        initialMembers={bookingState.members}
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
