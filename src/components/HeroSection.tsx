import { HERO_IMAGE } from '../data/serendibData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="top" className="relative bg-inverse-surface overflow-hidden">
      <ResilientImage
        src={HERO_IMAGE.url}
        alt={HERO_IMAGE.alt}
        className="w-full h-[520px] sm:h-[540px] object-cover object-center opacity-85"
        fallbackIcon="landscape"
        fallbackTitle="Sigiriya Lion Rock · Sri Lanka"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-inverse-surface/92 via-inverse-surface/68 to-inverse-surface/25" />

      <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-page-margin flex flex-col justify-center pb-8">
        <div className="max-w-2xl flex flex-col gap-gutter-md">
          <div className="self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface/92 text-on-surface shadow-sm">
            <span className="material-symbols-outlined text-base text-primary" aria-hidden="true">
              verified_user
            </span>
            <span className="font-label text-label-sm">
              SLTDA Approved · Private Chauffeurs · Tailored Itineraries · Colombo BIA
            </span>
          </div>

          <h1 className="font-display text-display-lg text-inverse-on-surface text-balance">
            Sri Lanka Serendib Tours
          </h1>

          <p className="font-body text-body-lg text-inverse-on-surface/90 max-w-prose text-pretty">
            From seamless airport pickup at Bandaranaike International to secure private chauffeur-driven sightseeing and multi-week journeys across Sri Lanka. Hotels and meals are excluded so you can arrange them to your own wishes.
          </p>

          <div className="pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
            <a
              href="#tours"
              className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                luggage
              </span>
              <span>Explore Tour Packages</span>
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container-low transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>View All Services</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
