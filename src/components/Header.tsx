import { useState } from 'react';

interface HeaderProps {
  onOpenCustomTour: () => void;
  savedQuotesCount: number;
  onScrollToPlanner: () => void;
}

export function Header({ onOpenCustomTour, savedQuotesCount, onScrollToPlanner }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin h-20 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="flex items-center gap-gutter-sm focus-visible:outline-2 focus-visible:outline-primary rounded-sm whitespace-nowrap shrink-0"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              explore
            </span>
          </span>
          <span className="font-headline text-title-lg text-on-surface leading-none whitespace-nowrap">
            Serendib Trails
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <a
            href="#services"
            className="font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Services
          </a>
          <a
            href="#tours"
            className="font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Tour Packages
          </a>
          <a
            href="#private-driver"
            className="font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Private Drivers
          </a>
          <a
            href="#custom-plan"
            className="font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            Custom Tours
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {savedQuotesCount > 0 && (
            <button
              type="button"
              onClick={onScrollToPlanner}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                receipt_long
              </span>
              <span className="tabular-nums">
                {savedQuotesCount} {savedQuotesCount === 1 ? 'Quote' : 'Quotes'}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenCustomTour}
            className="inline-flex items-center justify-center gap-gutter-sm px-5 sm:px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            Plan Custom Tour
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-outline-variant/40 bg-surface px-4 py-4 flex flex-col gap-3">
          <a
            href="#services"
            onClick={handleNavClick}
            className="py-2 font-label text-label-lg text-on-surface hover:text-primary"
          >
            Services
          </a>
          <a
            href="#tours"
            onClick={handleNavClick}
            className="py-2 font-label text-label-lg text-on-surface hover:text-primary"
          >
            Tour Packages
          </a>
          <a
            href="#private-driver"
            onClick={handleNavClick}
            className="py-2 font-label text-label-lg text-on-surface hover:text-primary"
          >
            Private Drivers
          </a>
          <a
            href="#custom-plan"
            onClick={handleNavClick}
            className="py-2 font-label text-label-lg text-on-surface hover:text-primary"
          >
            Custom Tours
          </a>
        </div>
      )}
    </header>
  );
}
