import { FormEvent, useEffect, useState } from 'react';
import {
  CHAUFFEUR_LANGUAGES,
  ChauffeurLanguage,
  CUSTOM_REGIONS,
  QuoteSubmission,
} from '../data/serendibData';

interface CustomItineraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitQuote: (quote: Omit<QuoteSubmission, 'id' | 'createdAt'>) => void;
}

export function CustomItineraryModal({
  isOpen,
  onClose,
  onSubmitQuote,
}: CustomItineraryModalProps) {
  const [arrivalAirport, setArrivalAirport] = useState('Colombo BIA Airport (CMB)');
  const [arrivalDate, setArrivalDate] = useState('January 2027');
  const [durationDays, setDurationDays] = useState(10);
  const [guests, setGuests] = useState(2);
  const [language, setLanguage] = useState<ChauffeurLanguage>('English');
  const [selectedRegions, setSelectedRegions] = useState<string[]>([
    'Sigiriya & Cultural Triangle',
    'Nuwara Eliya & Ella Train',
    'Galle Fort & South Coast',
  ]);
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleRegion = (region: string) => {
    setSelectedRegions((prev) =>
      prev.includes(region) ? prev.filter((r) => r !== region) : [...prev, region]
    );
  };

  const estimatedBudgetPerGuest = durationDays * 115;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (selectedRegions.length === 0) {
      setError('Please select at least one Sri Lankan region for your route.');
      return;
    }
    if (!arrivalDate.trim()) {
      setError('Please enter your arrival date or month.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address so we can send your custom itinerary.');
      return;
    }

    onSubmitQuote({
      serviceType: 'Custom Sri Lanka Tour Transport',
      origin: arrivalAirport,
      destination: selectedRegions.join(', '),
      travelersAndDates: `${guests} ${guests === 1 ? 'Guest' : 'Guests'} · ${durationDays} Days · ${arrivalDate.trim()}`,
      language,
      email: email.trim(),
      estimatedPrice: `Estimated from $${estimatedBudgetPerGuest}/guest (secure private transport only · hotels & meals excluded)`,
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/60 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-itinerary-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl bg-surface-container-lowest border border-outline-variant shadow-xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-outline-variant/50 bg-surface-container-low">
          <div>
            <span className="font-label text-label-sm text-primary">Bespoke Sri Lanka Planning</span>
            <h2 id="custom-itinerary-title" className="font-headline text-headline-lg text-on-surface">
              Design Your Private Circuit
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close custom itinerary builder"
            className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant/60 text-on-surface hover:bg-surface-container flex items-center justify-center cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex flex-col gap-4">
          <div className="p-3.5 rounded-lg bg-secondary-container/35 border border-secondary/20 font-body text-label-sm text-on-surface-variant">
            <span className="font-semibold text-on-surface">Secure Transportation Throughout:</span>{' '}
            Hotels and meals are excluded so guests can arrange them by their own wishes—we provide safe private vehicle and chauffeur transport across your entire route.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-lg text-on-surface">Arrival Airport</span>
              <select
                value={arrivalAirport}
                onChange={(e) => setArrivalAirport(e.target.value)}
                className="px-3.5 py-2.5 rounded-md border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:border-primary"
              >
                <option value="Colombo BIA Airport (CMB)">Colombo BIA Airport (CMB)</option>
                <option value="Mattala Airport (HRI)">Mattala Rajapaksa Airport (HRI)</option>
                <option value="Already in Colombo / Negombo">Already in Colombo / Negombo</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-lg text-on-surface">Arrival Date / Month</span>
              <input
                type="text"
                value={arrivalDate}
                onChange={(e) => setArrivalDate(e.target.value)}
                placeholder="e.g. Feb 12, 2027"
                className="px-3.5 py-2.5 rounded-md border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:border-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-on-surface">
                Duration ({durationDays} Days)
              </span>
              <input
                type="range"
                min={3}
                max={21}
                value={durationDays}
                onChange={(e) => setDurationDays(Number(e.target.value))}
                aria-label="Tour duration in days"
                className="accent-primary mt-1"
              />
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {[10, 12, 14, 21].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDurationDays(d)}
                    className={`px-2 py-0.5 rounded font-mono text-label-sm border transition-colors cursor-pointer tabular-nums ${
                      durationDays === d
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-low text-on-surface-variant border-outline-variant/60 hover:bg-surface-container'
                    }`}
                  >
                    {d}d
                  </button>
                ))}
              </div>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-lg text-on-surface">Travelers</span>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="px-3.5 py-2.5 rounded-md border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:border-primary"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-lg text-on-surface">Chauffeur Language</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as ChauffeurLanguage)}
                className="px-3.5 py-2.5 rounded-md border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:border-primary"
              >
                {CHAUFFEUR_LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label text-label-lg text-on-surface">Regions to Include</span>
            <div className="flex flex-wrap gap-2">
              {CUSTOM_REGIONS.map((region) => {
                const active = selectedRegions.includes(region);
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => toggleRegion(region)}
                    className={`px-3.5 py-2 rounded-lg font-label text-label-sm border transition-colors cursor-pointer ${
                      active
                        ? 'bg-secondary-container text-on-secondary-container border-secondary/40'
                        : 'bg-surface-container-low text-on-surface-variant border-outline-variant/50 hover:bg-surface-container'
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-on-surface">Your Email Address</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="px-3.5 py-2.5 rounded-md border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:border-primary"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-lg text-on-surface">
              Route Pacing &amp; Pickup Notes
            </span>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Drop-off at our booked Galle hotel, Kandy–Ella train luggage transfer, child seat..."
              className="px-3.5 py-2 rounded-md border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:border-primary resize-none"
            />
          </label>

          {error && (
            <p className="font-body text-label-sm text-error" role="alert">
              {error}
            </p>
          )}

          <div className="pt-3 border-t border-outline-variant/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-on-surface-variant">
                Transport Package Estimate (Hotels &amp; Meals Excluded)
              </span>
              <span className="font-mono text-title-md text-on-surface tabular-nums">
                From ${estimatedBudgetPerGuest.toLocaleString()} / guest
              </span>
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer shadow-sm"
            >
              <span>Send Itinerary Request</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
