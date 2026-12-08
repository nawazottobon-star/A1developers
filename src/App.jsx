import { useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Manifesto from './components/Manifesto';
import VillaShowcase from './components/VillaShowcase';
import Masterplan from './components/Masterplan';
import ThresholdDoor from './components/ThresholdDoor';
import FloorPlans from './components/FloorPlans';
import Specifications from './components/Specifications';
import LocationAndGallery from './components/LocationAndGallery';
import { Lightbox, VisitModal } from './components/Modals';

export default function App() {
  const [ready, setReady] = useState(false);
  const [visitState, setVisitState] = useState({ open: false, plot: null });
  const [lightboxItem, setLightboxItem] = useState(null);

  const openVisit = (plot = null) => setVisitState({ open: true, plot });
  const closeVisit = () => setVisitState({ open: false, plot: null });
  const openZoom = (src, caption) => setLightboxItem({ src, caption });

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <Navbar onBookVisit={() => openVisit()} />

      <main>
        <Hero ready={ready} onBookVisit={() => openVisit()} onZoom={openZoom} />
        <Manifesto onZoom={openZoom} />
        <VillaShowcase onZoom={openZoom} />
        <Masterplan onBookVisit={openVisit} onZoom={openZoom} />
        <ThresholdDoor onZoom={openZoom} />
        <FloorPlans onZoom={openZoom} />
        <Specifications onZoom={openZoom} />
        <LocationAndGallery onBookVisit={() => openVisit()} onZoom={openZoom} />
      </main>

      <VisitModal open={visitState.open} initialPlot={visitState.plot} onClose={closeVisit} />
      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
