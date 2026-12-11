import { useEffect, useState } from 'react';
import { CustomItineraryModal } from './components/CustomItineraryModal';
import { CustomTourBanner } from './components/CustomTourBanner';
import { EasyItineraryModal } from './components/EasyItineraryModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PackageCustomizerModal } from './components/PackageCustomizerModal';
import { QuickTripPlanner } from './components/QuickTripPlanner';
import { ServiceDetailModal, ServiceModalState } from './components/ServiceDetailModal';
import { ServicesSection } from './components/ServicesSection';
import { TourPackagesSection } from './components/TourPackagesSection';
import {
  AirportRoute,
  CoreService,
  QuoteSubmission,
  TRIP_TABS,
  TourPackage,
  TripTabKey,
  VehicleOption,
} from './data/serendibData';

const STORAGE_KEY = 'serendib_trails_quotes_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<TripTabKey>('airport');
  const [originValue, setOriginValue] = useState(TRIP_TABS.airport.originDefault);
  const [destValue, setDestValue] = useState('');
  const [travelersDatesValue, setTravelersDatesValue] = useState('2 Guests · Jan 15–24');

  const [selectedPackage, setSelectedPackage] = useState<TourPackage | null>(null);
  const [itineraryPackage, setItineraryPackage] = useState<TourPackage | null>(null);
  const [serviceModal, setServiceModal] = useState<ServiceModalState>(null);
  const [customModalOpen, setCustomModalOpen] = useState(false);

  const [submittedQuotes, setSubmittedQuotes] = useState<QuoteSubmission[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as QuoteSubmission[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(submittedQuotes));
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
  }, [submittedQuotes]);

  const scrollToPlanner = () => {
    const el = document.getElementById('quick-planner');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleTabChange = (tab: TripTabKey) => {
    setActiveTab(tab);
    setOriginValue(TRIP_TABS[tab].originDefault);
  };

  const handleAddQuote = (quoteData: Omit<QuoteSubmission, 'id' | 'createdAt'>) => {
    const newQuote: QuoteSubmission = {
      ...quoteData,
      id: `ST-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
    };
    setSubmittedQuotes((prev) => [newQuote, ...prev]);
    scrollToPlanner();
  };

  const handleSelectFleetVehicle = (vehicle: VehicleOption) => {
    setActiveTab('driver');
    setOriginValue(TRIP_TABS.driver.originDefault);
    setDestValue(`${vehicle.name} (${vehicle.capacity})`);
    scrollToPlanner();
  };

  const handleSelectAirportRoute = (route: AirportRoute) => {
    setActiveTab('airport');
    setOriginValue('Colombo BIA Airport (CMB)');
    setDestValue(route.to);
    scrollToPlanner();
  };

  const handleApplyCoreService = (service: CoreService) => {
    setActiveTab(service.recommendedTab);
    setOriginValue(TRIP_TABS[service.recommendedTab].originDefault);
    setDestValue(service.prefillDest);
    scrollToPlanner();
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-surface-variant/50 via-surface to-secondary-container/40 text-on-surface font-body">
      <Header
        onOpenCustomTour={() => setCustomModalOpen(true)}
        savedQuotesCount={submittedQuotes.length}
        onScrollToPlanner={scrollToPlanner}
      />

      <main className="flex-1">
        <HeroSection />

        <QuickTripPlanner
          activeTab={activeTab}
          onTabChange={handleTabChange}
          originValue={originValue}
          onOriginChange={setOriginValue}
          destValue={destValue}
          onDestChange={setDestValue}
          travelersDatesValue={travelersDatesValue}
          onTravelersDatesChange={setTravelersDatesValue}
          submittedQuotes={submittedQuotes}
          onSubmitQuote={handleAddQuote}
          onClearQuotes={() => setSubmittedQuotes([])}
        />

        <ServicesSection
          onReserveDriver={() => setServiceModal({ type: 'fleet' })}
          onBookAirportTransfer={() => setServiceModal({ type: 'airport' })}
          onSelectCoreService={(service) => setServiceModal({ type: 'core', service })}
        />

        <TourPackagesSection
          onViewItinerary={(pkg) => setItineraryPackage(pkg)}
          onCustomizePackage={(pkg) => setSelectedPackage(pkg)}
          onOpenCustomTour={() => setCustomModalOpen(true)}
        />

        <CustomTourBanner onOpenCustomTour={() => setCustomModalOpen(true)} />
      </main>

      <Footer />

      <EasyItineraryModal
        tourPackage={itineraryPackage}
        onSelectTour={(pkg) => setItineraryPackage(pkg)}
        onClose={() => setItineraryPackage(null)}
        onCustomize={(pkg) => setSelectedPackage(pkg)}
      />

      <PackageCustomizerModal
        tourPackage={selectedPackage}
        onClose={() => setSelectedPackage(null)}
        onSubmitQuote={handleAddQuote}
      />

      <ServiceDetailModal
        modalState={serviceModal}
        onClose={() => setServiceModal(null)}
        onSelectFleetVehicle={handleSelectFleetVehicle}
        onSelectAirportRoute={handleSelectAirportRoute}
        onApplyCoreService={handleApplyCoreService}
      />

      <CustomItineraryModal
        isOpen={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        onSubmitQuote={handleAddQuote}
      />
    </div>
  );
}
