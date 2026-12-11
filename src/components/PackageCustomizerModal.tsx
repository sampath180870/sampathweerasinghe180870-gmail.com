import { FormEvent, useEffect, useState } from 'react';
import {
  CHAUFFEUR_LANGUAGES,
  ChauffeurLanguage,
  QuoteSubmission,
  TourPackage,
  VEHICLE_FLEET,
} from '../data/serendibData';
import { ResilientImage } from './ResilientImage';

interface PackageCustomizerModalProps {
  tourPackage: TourPackage | null;
  onClose: () => void;
  onSubmitQuote: (quote: Omit<QuoteSubmission, 'id' | 'createdAt'>) => void;
}

export function PackageCustomizerModal({
  tourPackage,
  onClose,
  onSubmitQuote,
}: PackageCustomizerModalProps) {
  const [vehicleId, setVehicleId] = useState<string>(VEHICLE_FLEET[0].id);
  const [language, setLanguage] = useState<ChauffeurLanguage>('English');
  const [guests, setGuests] = useState<number>(2);
  const [dates, setDates] = useState<string>('January 2027');
  const [email, setEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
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

  const selectedVehicle = VEHICLE_FLEET.find((v) => v.id === vehicleId) ?? VEHICLE_FLEET[0];
  const perGuestPrice = tourPackage.basePricePerGuest;
  const totalEstimate = perGuestPrice * guests;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!dates.trim()) {
      setError('Please enter your preferred travel dates or month.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    onSubmitQuote({
      serviceType: `Tour Transport · ${tourPackage.title}`,
      origin: 'Colombo BIA Airport (CMB)',
      destination: `${tourPackage.title} (${selectedVehicle.name})`,
      travelersAndDates: `${guests} ${guests === 1 ? 'Guest' : 'Guests'} · ${dates.trim()}`,
      language,
      email: email.trim() || undefined,
      estimatedPrice: `Estimated $${perGuestPrice}/guest ($${totalEstimate} total · secure transport only, hotels & meals excluded)`,
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/60 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="package-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-xl bg-surface-container-lowest border border-outline-variant shadow-xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-outline-variant/50 bg-surface-container-low">
          <div>
            <span className="font-label text-label-sm text-primary">
              {tourPackage.category} · {tourPackage.durationLabel}
            </span>
            <h2 id="package-modal-title" className="font-headline text-headline-lg text-on-surface">
              {tourPackage.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close package customizer"
            className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant/60 text-on-surface hover:bg-surface-container flex items-center justify-center cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Itinerary & Highlights */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <ResilientImage
              src={tourPackage.imageUrl}
              alt={tourPackage.imageAlt}
              className="w-full h-52 object-cover rounded-lg"
              fallbackIcon="explore"
              fallbackTitle={tourPackage.title}
            />

            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <h3 className="font-title text-title-md text-on-surface">Day-by-Day Circuit</h3>
                <button
                  type="button"
                  onClick={async () => {
                    const text = [
                      `${tourPackage.title} (${tourPackage.durationLabel})`,
                      ...tourPackage.itinerary.map(
                        (d) =>
                          `Day ${String(d.day).padStart(2, '0')}: ${d.title} — ${d.summary} (Overnight: ${d.overnight})`
                      ),
                      '',
                      'Note: Tour itineraries are flexible. Hotels and meals are excluded and can be arranged by the guest’s own wishes—we provide secure transportation throughout the journey.',
                    ].join('\n');
                    try {
                      await navigator.clipboard.writeText(text);
                      setCopied(true);
                      window.setTimeout(() => setCopied(false), 2500);
                    } catch {
                      // Ignore clipboard restrictions
                    }
                  }}
                  className="inline-flex items-center gap-1 font-label text-label-sm text-primary hover:underline cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  <span>{copied ? 'Copied' : 'Copy Itinerary'}</span>
                </button>
              </div>
              <ol className="flex flex-col divide-y divide-outline-variant/40 border border-outline-variant/40 rounded-lg bg-surface">
                {tourPackage.itinerary.map((item) => (
                  <li key={item.day} className="p-3.5 flex gap-3">
                    <span className="font-mono text-mono-md text-primary shrink-0 tabular-nums pt-0.5">
                      Day {String(item.day).padStart(2, '0')}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-title text-label-lg text-on-surface">{item.title}</span>
                      <p className="font-body text-body-md text-on-surface-variant">{item.summary}</p>
                      <span className="font-label text-label-sm text-secondary">
                        Overnight Area: {item.overnight}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-3 font-body text-label-sm text-on-surface-variant bg-surface-container-low border border-outline-variant/40 rounded-lg px-3.5 py-2.5">
                <span className="font-semibold text-on-surface">Note:</span> Tour itineraries are flexible. Hotels and meals are excluded and can be arranged by the guest&apos;s own wishes—we provide secure transportation throughout the journey.
              </p>
            </div>
          </div>

          {/* Right: Customization Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-5 flex flex-col gap-4">
            <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/40 flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">
                Transport Package Estimate
              </span>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-2xl font-medium text-primary tabular-nums">
                  ${perGuestPrice.toLocaleString()}{' '}
                  <span className="text-sm text-on-surface-variant">/ guest</span>
                </span>
                <span className="font-mono text-mono-md text-on-surface tabular-nums">
                  Total ${totalEstimate.toLocaleString()}
                </span>
              </div>
              <span className="font-body text-label-sm text-on-surface-variant">
                Includes secure private vehicle, fuel, tolls &amp; chauffeur throughout. Hotels &amp; meals excluded.
              </span>
            </div>

            <div className="p-3.5 rounded-lg bg-secondary-container/35 border border-secondary/20 flex flex-col gap-1.5">
              <div className="flex items-center gap-1.5 font-label text-label-sm text-secondary">
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  verified_user
                </span>
                <span>Secure Journey Transportation</span>
              </div>
              <p className="font-body text-label-sm text-on-surface-variant leading-relaxed">
                Hotels and meals are excluded so you can arrange them to your own wishes. Your chauffeur provides safe door-to-door transfers to every hotel and restaurant you choose.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-lg text-on-surface">Guests</span>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="px-3 py-2.5 rounded-md border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:border-primary"
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-lg text-on-surface">Vehicle</span>
                <select
                  value={vehicleId}
                  onChange={(e) => setVehicleId(e.target.value)}
                  className="px-3 py-2.5 rounded-md border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:border-primary"
                >
                  {VEHICLE_FLEET.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.id === 'sedan'
                        ? 'Sedan (1–3)'
                        : v.id === 'suv'
                        ? 'SUV (1–4)'
                        : v.id === 'kdh-flat'
                        ? 'KDH Flat-Roof (3–5)'
                        : 'KDH High-Roof (4–7)'}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-lg text-on-surface">Chauffeur Language</span>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as ChauffeurLanguage)}
                  className="px-3 py-2.5 rounded-md border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:border-primary"
                >
                  {CHAUFFEUR_LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-lg text-on-surface">Preferred Dates</span>
                <input
                  type="text"
                  value={dates}
                  onChange={(e) => setDates(e.target.value)}
                  placeholder="e.g. Jan 15–21, 2027"
                  className="px-3.5 py-2.5 rounded-md border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:border-primary"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-lg text-on-surface">Email (optional)</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="traveler@example.com"
                className="px-3.5 py-2.5 rounded-md border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:border-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-lg text-on-surface">Route &amp; Pickup Notes</span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share your booked hotels for pickup/drop-off, scenic train stops, or route adjustments..."
                className="px-3.5 py-2 rounded-md border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:border-primary resize-none"
              />
            </label>

            {error && (
              <p className="text-label-sm text-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-1 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer shadow-sm"
            >
              <span>Request Transport Quote</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
