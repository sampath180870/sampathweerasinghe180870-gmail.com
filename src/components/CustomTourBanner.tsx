interface CustomTourBannerProps {
  onOpenCustomTour: () => void;
}

export function CustomTourBanner({ onOpenCustomTour }: CustomTourBannerProps) {
  return (
    <section id="custom-plan" className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section">
      <div className="rounded-xl bg-gradient-to-r from-primary via-primary-container to-tertiary text-on-primary p-gutter-xl md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl shadow-md">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-lg text-inverse-primary">
            Bespoke Sri Lanka Planning
          </span>
          <h2 className="font-headline text-headline-lg text-on-primary text-balance">
            Want a route built around your exact flight and interests?
          </h2>
          <p className="font-body text-body-lg text-on-primary/90 text-pretty">
            Share your arrival date, group size, and preferred pace—we provide secure transportation with an experienced chauffeur-guide throughout your journey, while you arrange hotels and meals to your own wishes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={onOpenCustomTour}
            className="inline-flex items-center justify-center gap-gutter-sm px-7 py-3.5 rounded-full bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container-low transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              edit_calendar
            </span>
            <span>Start Custom Itinerary</span>
          </button>
        </div>
      </div>
    </section>
  );
}
