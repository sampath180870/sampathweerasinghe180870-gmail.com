import { useState } from 'react';
import {
  CORE_SERVICES,
  CoreService,
  DRIVER_IMAGE,
  KDH_FLAT_ROOF_IMAGE,
} from '../data/serendibData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onReserveDriver: () => void;
  onBookAirportTransfer: () => void;
  onSelectCoreService: (service: CoreService) => void;
}

export function ServicesSection({
  onReserveDriver,
  onBookAirportTransfer,
  onSelectCoreService,
}: ServicesSectionProps) {
  const [vanPreview, setVanPreview] = useState<'flat' | 'high'>('flat');
  const activeVanImage = vanPreview === 'flat' ? KDH_FLAT_ROOF_IMAGE : DRIVER_IMAGE;

  return (
    <section id="services" className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-lg text-primary">End-to-End Hospitality</span>
          <h2 className="font-headline text-headline-lg text-on-surface text-balance">
            Every travel arrangement handled by one local team
          </h2>
        </div>
        <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
          We provide secure, private transportation and multilingual chauffeur-guides throughout your journey—while hotels and meals are excluded and arranged by your own wishes.
        </p>
      </div>

      {/* Featured Transport & Airport Band */}
      <div id="private-driver" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg mb-gutter-lg items-stretch">
        <article className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg p-gutter-lg rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/40 items-center">
          <div className="flex flex-col gap-2.5 h-full">
            <ResilientImage
              src={activeVanImage.url}
              alt={activeVanImage.alt}
              className="w-full h-60 sm:flex-1 min-h-[220px] object-cover rounded-lg"
              fallbackIcon="directions_car"
              fallbackTitle="Private Chauffeur Fleet"
            />
            <div className="flex items-center gap-1.5 p-1 rounded-lg bg-surface-container-low">
              <button
                type="button"
                onClick={() => setVanPreview('flat')}
                className={`flex-1 py-1.5 px-2.5 rounded-md font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                  vanPreview === 'flat'
                    ? 'bg-surface-container-lowest text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                KDH Flat-Roof
              </button>
              <button
                type="button"
                onClick={() => setVanPreview('high')}
                className={`flex-1 py-1.5 px-2.5 rounded-md font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                  vanPreview === 'high'
                    ? 'bg-surface-container-lowest text-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                KDH High-Roof
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between h-full gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-1.5 text-on-surface-variant">
                <span className="material-symbols-outlined text-base text-primary" aria-hidden="true">
                  directions_car
                </span>
                <span className="font-label text-label-sm text-primary">Most Requested</span>
              </div>
              <h3 className="font-title text-title-lg text-on-surface">
                Tourist Transportation with a Driver
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Travel in modern, air-conditioned sedans, SUVs, or Toyota KDH flat-roof and high-roof vans with English, Hindi, Arabic, and Spanish-speaking chauffeur-guides who know every scenic backroad.
              </p>
              <p className="font-label text-label-sm text-secondary">
                Chauffeurs fluent in: English · Hindi · Arabic · Spanish
              </p>
            </div>
            <div className="pt-gutter-sm border-t border-outline-variant/40 flex items-center justify-between gap-gutter-sm">
              <span className="font-mono text-label-sm text-on-surface-variant">
                Sedan · SUV · KDH Flat / High-Roof
              </span>
              <button
                type="button"
                onClick={onReserveDriver}
                className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Reserve vehicle</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </article>

        <article className="lg:col-span-5 flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-xl bg-secondary-container/45 border border-secondary/20">
          <div className="flex flex-col gap-gutter-sm">
            <div className="w-11 h-11 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                flight_land
              </span>
            </div>
            <h3 className="font-title text-title-lg text-on-surface">
              Airport Pickup &amp; Drop-off Services
            </h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              24/7 flight-tracked meet-and-greet at Bandaranaike International Airport (CMB) and Mattala (HRI). Direct private transfers to Colombo, Negombo, Galle, or Kandy with complimentary waiting time.
            </p>
          </div>
          <footer className="pt-gutter-sm border-t border-secondary/20 flex items-center justify-between gap-gutter-md">
            <span className="font-mono text-mono-md text-on-surface-variant">CMB &amp; HRI · Islandwide</span>
            <button
              type="button"
              onClick={onBookAirportTransfer}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Transfer
            </button>
          </footer>
        </article>
      </div>

      {/* Remaining 5 Core Services in Balanced Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
        {CORE_SERVICES.map((service) => (
          <button
            key={service.id}
            type="button"
            onClick={() => onSelectCoreService(service)}
            className="text-left group flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/40 hover:border-primary/50 hover:shadow-md transition-all duration-150 h-full cursor-pointer"
          >
            <div className="flex flex-col gap-gutter-sm">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  service.tone === 'primary'
                    ? 'bg-surface-variant text-primary'
                    : 'bg-secondary-container text-secondary'
                }`}
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {service.icon}
                </span>
              </div>
              <h3 className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {service.description}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 font-label text-label-sm text-primary pt-2 border-t border-outline-variant/30">
              <span>{service.startingRate}</span>
              <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
