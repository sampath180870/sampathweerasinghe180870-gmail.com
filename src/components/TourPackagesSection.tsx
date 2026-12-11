import { useState } from 'react';
import { TOUR_PACKAGES, TourPackage } from '../data/serendibData';
import { ResilientImage } from './ResilientImage';

interface TourPackagesSectionProps {
  onViewItinerary: (pkg: TourPackage) => void;
  onCustomizePackage: (pkg: TourPackage) => void;
  onOpenCustomTour: () => void;
}

type DurationFilter = 'all' | 'short' | 'extended' | 'grand';

const FILTER_OPTIONS: { id: DurationFilter; label: string }[] = [
  { id: 'all', label: 'All Circuits (7)' },
  { id: 'short', label: '5–8 Days' },
  { id: 'extended', label: '10–14 Days' },
  { id: 'grand', label: '21 Days' },
];

export function TourPackagesSection({
  onViewItinerary,
  onCustomizePackage,
  onOpenCustomTour,
}: TourPackagesSectionProps) {
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('all');

  const filteredPackages = TOUR_PACKAGES.filter((pkg) => {
    if (durationFilter === 'short') return pkg.daysCount <= 8;
    if (durationFilter === 'extended') return pkg.daysCount >= 10 && pkg.daysCount <= 14;
    if (durationFilter === 'grand') return pkg.daysCount >= 21;
    return true;
  });

  const getRouteStops = (pkg: TourPackage): string => {
    const stops = pkg.itinerary.reduce<string[]>((acc, item) => {
      if (item.overnight !== 'Departure' && acc[acc.length - 1] !== item.overnight) {
        acc.push(item.overnight);
      }
      return acc;
    }, []);
    return stops.join(' → ');
  };

  return (
    <section
      id="tours"
      className="bg-gradient-to-br from-secondary-container/55 via-surface-variant/45 to-secondary-container/35 py-section border-y border-outline-variant/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-lg">
          <div className="max-w-xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-lg text-secondary">Signature Itineraries</span>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              Sample Sri Lanka circuits ready to customize
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Secure transportation provided throughout the journey. Hotels and meals are excluded and arranged by guests&apos; own wishes.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCustomTour}
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <span>Request a tailored route</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Duration Filter Bar + Quick Itinerary Launcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-gutter-xl">
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface-container-lowest/85 border border-outline-variant/50"
            role="group"
            aria-label="Filter tour packages by duration"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = durationFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDurationFilter(opt.id)}
                  className={`px-4 py-2 rounded-lg font-label text-label-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onViewItinerary(filteredPackages[0] ?? TOUR_PACKAGES[0])}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface-container-lowest border border-outline-variant/60 text-on-surface font-label text-label-sm hover:bg-surface-container-low transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-base text-secondary" aria-hidden="true">
              map
            </span>
            <span>Compare All Day-by-Day Itineraries</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.id}
              className="flex flex-col justify-between rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/40 overflow-hidden h-full"
            >
              <div>
                <ResilientImage
                  src={pkg.imageUrl}
                  alt={pkg.imageAlt}
                  className="w-full h-56 object-cover"
                  fallbackIcon="explore"
                  fallbackTitle={pkg.title}
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm text-label-sm">
                    <span
                      className={`font-label ${
                        pkg.categoryTone === 'secondary' ? 'text-secondary' : 'text-primary'
                      }`}
                    >
                      {pkg.category}
                    </span>
                    <span className="font-mono text-mono-md text-on-surface-variant tabular-nums whitespace-nowrap">
                      {pkg.durationLabel}
                    </span>
                  </div>
                  <h3 className="font-title text-title-lg text-on-surface">{pkg.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {pkg.routeSummary}
                  </p>
                  <div className="pt-2 mt-1 border-t border-outline-variant/30 flex flex-col gap-0.5">
                    <span className="font-label text-label-sm text-secondary">Overnight Stops</span>
                    <span className="font-body text-label-sm text-on-surface leading-snug">
                      {getRouteStops(pkg)}
                    </span>
                    <span className="font-body text-label-sm text-on-surface-variant italic pt-1">
                      Note: Itinerary is flexible. Hotels &amp; meals excluded (own wishes); secure transport throughout.
                    </span>
                  </div>
                </div>
              </div>

              <footer className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-outline-variant/40 flex items-center justify-between gap-gutter-sm">
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-on-surface-variant">Starting from</span>
                  <span className="font-mono text-title-md text-on-surface tabular-nums">
                    ${pkg.basePricePerGuest.toLocaleString()} / guest
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onViewItinerary(pkg)}
                    className="inline-flex items-center justify-center px-3.5 py-2.5 rounded-full bg-surface-container-low text-on-surface font-label text-label-sm hover:bg-surface-container transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    View Itinerary
                  </button>
                  <button
                    type="button"
                    onClick={() => onCustomizePackage(pkg)}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    Customize
                  </button>
                </div>
              </footer>
            </article>
          ))}
        </div>

        <p className="mt-gutter-lg font-body text-body-md text-on-surface-variant">
          Note: Tour itineraries are flexible. Hotels and meals are excluded and can be arranged by the guest&apos;s own wishes—we provide secure transportation throughout the entire journey.
        </p>
      </div>
    </section>
  );
}
