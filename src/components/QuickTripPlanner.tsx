import { FormEvent, useState } from 'react';
import {
  AIRPORT_ROUTES,
  CHAUFFEUR_LANGUAGES,
  ChauffeurLanguage,
  QuoteSubmission,
  TRIP_TABS,
  TripTabKey,
  VEHICLE_FLEET,
} from '../data/serendibData';

interface QuickTripPlannerProps {
  activeTab: TripTabKey;
  onTabChange: (tab: TripTabKey) => void;
  originValue: string;
  onOriginChange: (val: string) => void;
  destValue: string;
  onDestChange: (val: string) => void;
  travelersDatesValue: string;
  onTravelersDatesChange: (val: string) => void;
  submittedQuotes: QuoteSubmission[];
  onSubmitQuote: (quote: Omit<QuoteSubmission, 'id' | 'createdAt'>) => void;
  onClearQuotes: () => void;
}

export function QuickTripPlanner({
  activeTab,
  onTabChange,
  originValue,
  onOriginChange,
  destValue,
  onDestChange,
  travelersDatesValue,
  onTravelersDatesChange,
  submittedQuotes,
  onSubmitQuote,
  onClearQuotes,
}: QuickTripPlannerProps) {
  const [contactEmail, setContactEmail] = useState('');
  const [chauffeurLanguage, setChauffeurLanguage] = useState<ChauffeurLanguage>('English');
  const [showEmailField, setShowEmailField] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [dismissedBanner, setDismissedBanner] = useState(false);

  const cfg = TRIP_TABS[activeTab];
  const latestQuote = submittedQuotes[0] ?? null;

  const estimateFromInputs = (): string => {
    if (activeTab === 'airport') {
      const lower = destValue.toLowerCase();
      const matched = AIRPORT_ROUTES.find(
        (r) =>
          lower.includes(r.to.toLowerCase().split(' ')[0]) ||
          (lower.includes('galle') && r.id === 'cmb-galle') ||
          (lower.includes('kandy') && r.id === 'cmb-kandy') ||
          (lower.includes('colombo') && r.id === 'cmb-colombo') ||
          (lower.includes('negombo') && r.id === 'cmb-negombo') ||
          (lower.includes('sigiriya') && r.id === 'cmb-sigiriya') ||
          (lower.includes('ella') && r.id === 'cmb-ella')
      );
      if (matched) {
        return `Private airport transfer (${matched.duration} drive) with flight tracking`;
      }
      return '24/7 private airport meet-and-greet with flight tracking';
    }

    if (activeTab === 'driver') {
      const lower = destValue.toLowerCase();
      const matched = VEHICLE_FLEET.find((v) =>
        lower.includes('flat')
          ? v.id === 'kdh-flat'
          : lower.includes('van') || lower.includes('kdh') || lower.includes('6') || lower.includes('7')
          ? v.id === 'kdh'
          : lower.includes('suv')
          ? v.id === 'suv'
          : v.id === 'sedan'
      );
      return matched
        ? `Chauffeur-driven ${matched.name} (${matched.capacity})`
        : 'Private chauffeur-driven touring vehicle availability';
    }

    return 'Secure private transportation throughout the journey (hotels & meals excluded)';
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!originValue.trim() || !destValue.trim() || !travelersDatesValue.trim()) {
      setErrorMessage('Please enter your pickup/start point, destination, and travelers & dates.');
      return;
    }

    if (showEmailField && contactEmail.trim()) {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim());
      if (!emailOk) {
        setErrorMessage('Please enter a valid email address so our Colombo desk can reply.');
        return;
      }
    }

    onSubmitQuote({
      serviceType: cfg.label,
      origin: originValue.trim(),
      destination: destValue.trim(),
      travelersAndDates: travelersDatesValue.trim(),
      language: chauffeurLanguage,
      email: contactEmail.trim() || undefined,
      estimatedPrice: estimateFromInputs(),
    });
    setDismissedBanner(false);
  };

  return (
    <section
      id="quick-planner"
      aria-label="Quick trip planner"
      className="relative z-20 max-w-6xl mx-auto px-4 sm:px-page-margin -mt-12"
    >
      <div className="rounded-xl bg-surface-container-lowest shadow-md border border-outline-variant/60 p-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant/40">
          <div className="flex flex-wrap items-center gap-gutter-sm" role="tablist" aria-label="Service type">
            {(Object.keys(TRIP_TABS) as TripTabKey[]).map((key) => {
              const item = TRIP_TABS[key];
              const isSelected = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    onTabChange(key);
                    setErrorMessage(null);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2 font-label text-label-sm text-on-surface-variant">
              <span>Chauffeur:</span>
              <select
                value={chauffeurLanguage}
                onChange={(e) => setChauffeurLanguage(e.target.value as ChauffeurLanguage)}
                aria-label="Preferred chauffeur language"
                className="px-2.5 py-1 rounded-md border border-outline-variant bg-surface-container-lowest text-label-sm text-on-surface focus:outline-none focus:border-primary cursor-pointer"
              >
                {CHAUFFEUR_LANGUAGES.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={() => setShowEmailField((prev) => !prev)}
              className="font-label text-label-sm text-primary hover:underline cursor-pointer whitespace-nowrap"
            >
              {showEmailField ? 'Hide email field' : '+ Add contact email'}
            </button>
            <span className="font-label text-label-sm text-secondary flex items-center gap-1.5 whitespace-nowrap">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                schedule
              </span>
              <span>Free itinerary quote within 4 hours</span>
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="pt-gutter-md">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-md items-end">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface">{cfg.originLabel}</span>
              <input
                type="text"
                value={originValue}
                onChange={(e) => onOriginChange(e.target.value)}
                placeholder={cfg.originDefault}
                className="w-full px-4 py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface">{cfg.destLabel}</span>
              <input
                type="text"
                value={destValue}
                onChange={(e) => onDestChange(e.target.value)}
                placeholder={cfg.destPlaceholder}
                className="w-full px-4 py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface">Travelers &amp; Dates</span>
              <input
                type="text"
                value={travelersDatesValue}
                onChange={(e) => onTravelersDatesChange(e.target.value)}
                placeholder="e.g. 2 Guests · Jan 15–24"
                className="w-full px-4 py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{cfg.submitLabel}</span>
            </button>
          </div>

          {showEmailField && (
            <div className="mt-gutter-md grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Your Email or WhatsApp (optional for instant estimate)
                </span>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="traveler@example.com"
                  className="w-full px-4 py-2.5 rounded-md bg-surface-container-lowest border border-outline-variant text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>
            </div>
          )}
        </form>

        {errorMessage && (
          <div
            role="alert"
            className="mt-gutter-md p-gutter-md rounded-md bg-error-container text-on-error-container flex items-center gap-gutter-sm"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              error
            </span>
            <span className="font-body text-body-md">{errorMessage}</span>
          </div>
        )}

        {latestQuote && !dismissedBanner && (
          <div className="mt-gutter-md p-gutter-md rounded-md bg-secondary-container text-on-secondary-container flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex items-start sm:items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg shrink-0 mt-0.5 sm:mt-0" aria-hidden="true">
                check_circle
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-lg">
                  Request noted ({latestQuote.id}) · {latestQuote.serviceType}
                </span>
                <span className="font-body text-body-md">
                  {latestQuote.origin} → {latestQuote.destination} ({latestQuote.travelersAndDates}
                  {latestQuote.language ? ` · ${latestQuote.language}-speaking chauffeur` : ''}).{' '}
                  {latestQuote.estimatedPrice}. Our Colombo travel desk will send vehicle options and transparent pricing shortly.
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              {submittedQuotes.length > 1 && (
                <button
                  type="button"
                  onClick={onClearQuotes}
                  className="font-label text-label-sm underline cursor-pointer whitespace-nowrap"
                >
                  Clear history ({submittedQuotes.length})
                </button>
              )}
              <button
                type="button"
                onClick={() => setDismissedBanner(true)}
                className="font-label text-label-lg underline cursor-pointer whitespace-nowrap"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
