import { useEffect, useState } from 'react';
import { TOUR_PACKAGES, TourPackage } from '../data/serendibData';

interface EasyItineraryModalProps {
  tourPackage: TourPackage | null;
  onSelectTour: (pkg: TourPackage) => void;
  onClose: () => void;
  onCustomize: (pkg: TourPackage) => void;
}

export function EasyItineraryModal({
  tourPackage,
  onSelectTour,
  onClose,
  onCustomize,
}: EasyItineraryModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!tourPackage) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [tourPackage, onClose]);

  if (!tourPackage) return null;

  const uniqueStops = tourPackage.itinerary.reduce<string[]>((acc, item) => {
    if (item.overnight !== 'Departure' && acc[acc.length - 1] !== item.overnight) {
      acc.push(item.overnight);
    }
    return acc;
  }, []);

  const handleCopy = async () => {
    const lines = [
      `${tourPackage.title} (${tourPackage.durationLabel})`,
      `Route: ${uniqueStops.join(' → ')}`,
      '',
      ...tourPackage.itinerary.map(
        (d) => `Day ${String(d.day).padStart(2, '0')} | ${d.title} (Overnight: ${d.overnight}) — ${d.summary}`
      ),
      '',
      'Note: Tour itineraries are flexible. Hotels and meals are excluded and can be arranged by the guest’s own wishes—we provide secure transportation throughout the journey.',
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard errors in restricted frames
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/60 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="easy-itinerary-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-xl bg-surface-container-lowest border border-outline-variant shadow-xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-outline-variant/50 bg-surface-container-low flex items-center justify-between gap-4">
          <div>
            <span className="font-label text-label-sm text-secondary">
              {tourPackage.category} · {tourPackage.durationLabel}
            </span>
            <h2 id="easy-itinerary-title" className="font-headline text-headline-lg text-on-surface">
              {tourPackage.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close itinerary viewer"
            className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant/60 text-on-surface hover:bg-surface-container flex items-center justify-center cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Instant Tour Switcher */}
        <div className="px-6 py-3 border-b border-outline-variant/40 bg-surface flex flex-wrap items-center gap-1.5">
          {TOUR_PACKAGES.map((pkg) => {
            const active = pkg.id === tourPackage.id;
            return (
              <button
                key={pkg.id}
                type="button"
                onClick={() => {
                  onSelectTour(pkg);
                  setCopied(false);
                }}
                className={`px-3 py-1.5 rounded-lg font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  active
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {pkg.daysCount} Days
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto flex flex-col gap-5">
          {/* At-a-glance Overnight Trail */}
          <div className="p-4 rounded-lg bg-secondary-container/35 border border-secondary/20 flex flex-col gap-1.5">
            <span className="font-label text-label-sm text-secondary">
              Route at a Glance (Overnight Stops)
            </span>
            <p className="font-title text-title-md text-on-surface leading-relaxed">
              {uniqueStops.join('  →  ')}
            </p>
          </div>

          {/* Easy Scannable Day-by-Day Table */}
          <div className="border border-outline-variant/50 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container-low border-b border-outline-variant/50">
                <tr>
                  <th className="py-2.5 px-4 font-label text-label-sm text-on-surface-variant w-24">
                    Day
                  </th>
                  <th className="py-2.5 px-4 font-label text-label-sm text-on-surface-variant">
                    Plan &amp; Highlights
                  </th>
                  <th className="py-2.5 px-4 font-label text-label-sm text-on-surface-variant w-44 hidden sm:table-cell">
                    Overnight Stay
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/40">
                {tourPackage.itinerary.map((item) => (
                  <tr key={item.day} className="odd:bg-surface-container-lowest even:bg-surface">
                    <td className="py-3 px-4 align-top font-mono text-mono-md text-primary tabular-nums whitespace-nowrap">
                      Day {String(item.day).padStart(2, '0')}
                    </td>
                    <td className="py-3 px-4 align-top">
                      <div className="font-title text-body-md font-semibold text-on-surface">
                        {item.title}
                      </div>
                      <p className="font-body text-body-md text-on-surface-variant mt-0.5">
                        {item.summary}
                      </p>
                      <span className="sm:hidden inline-block mt-1 font-label text-label-sm text-secondary">
                        Stay: {item.overnight}
                      </span>
                    </td>
                    <td className="py-3 px-4 align-top font-label text-label-sm text-secondary hidden sm:table-cell">
                      {item.overnight}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="font-body text-body-md text-on-surface-variant bg-surface-container-low border border-outline-variant/40 rounded-lg px-4 py-3">
            <span className="font-semibold text-on-surface">Note:</span> Tour itineraries are flexible. Hotels and meals are excluded and can be arranged by the guest&apos;s own wishes—we provide secure transportation throughout the journey.
          </p>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-outline-variant/50 bg-surface-container-low flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-on-surface-variant">
              Transport Package From (Hotels &amp; Meals Excluded)
            </span>
            <span className="font-mono text-title-md text-on-surface tabular-nums">
              ${tourPackage.basePricePerGuest.toLocaleString()} / guest
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label text-label-sm hover:bg-surface-container transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                {copied ? 'check' : 'content_copy'}
              </span>
              <span>{copied ? 'Copied' : 'Copy Itinerary'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onCustomize(tourPackage);
              }}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
            >
              Customize This Tour
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
