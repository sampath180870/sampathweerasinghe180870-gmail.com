export function Footer() {
  return (
    <footer className="bg-tertiary text-on-tertiary">
      <div className="max-w-7xl mx-auto px-4 sm:px-page-margin py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-lg text-on-tertiary">Serendib Trails</span>
          <p className="font-body text-body-md text-on-tertiary/85">
            Colombo &amp; Kandy, Sri Lanka · Licensed Inbound Tour Operator
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-lg text-body-md text-on-tertiary/90">
          <a href="#services" className="hover:text-secondary-container transition-colors whitespace-nowrap">
            Airport Transfers
          </a>
          <a href="#private-driver" className="hover:text-secondary-container transition-colors whitespace-nowrap">
            Private Drivers
          </a>
          <a href="#tours" className="hover:text-secondary-container transition-colors whitespace-nowrap">
            Tour Packages
          </a>
          <a href="#custom-plan" className="hover:text-secondary-container transition-colors whitespace-nowrap">
            Custom Tours
          </a>
        </div>
      </div>
    </footer>
  );
}
