import { useEffect } from 'react';
import {
  AIRPORT_ROUTES,
  AirportRoute,
  CoreService,
  VEHICLE_FLEET,
  VehicleOption,
} from '../data/serendibData';
import { ResilientImage } from './ResilientImage';

export type ServiceModalState =
  | { type: 'fleet' }
  | { type: 'airport' }
  | { type: 'core'; service: CoreService }
  | null;

interface ServiceDetailModalProps {
  modalState: ServiceModalState;
  onClose: () => void;
  onSelectFleetVehicle: (vehicle: VehicleOption) => void;
  onSelectAirportRoute: (route: AirportRoute) => void;
  onApplyCoreService: (service: CoreService) => void;
}

export function ServiceDetailModal({
  modalState,
  onClose,
  onSelectFleetVehicle,
  onSelectAirportRoute,
  onApplyCoreService,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!modalState) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modalState, onClose]);

  if (!modalState) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/60 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-xl bg-surface-container-lowest border border-outline-variant shadow-xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-outline-variant/50 bg-surface-container-low">
          <div>
            <span className="font-label text-label-sm text-primary">
              {modalState.type === 'fleet'
                ? 'Private Chauffeur Fleet'
                : modalState.type === 'airport'
                ? '24/7 Flight-Tracked Transfers'
                : 'Licensed Local Service'}
            </span>
            <h2 id="service-modal-title" className="font-headline text-headline-lg text-on-surface">
              {modalState.type === 'fleet'
                ? 'Choose Your Touring Vehicle'
                : modalState.type === 'airport'
                ? 'Airport Transfer Routes (CMB)'
                : modalState.service.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant/60 text-on-surface hover:bg-surface-container flex items-center justify-center cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {modalState.type === 'fleet' && (
            <div className="flex flex-col gap-4">
              <p className="font-body text-body-md text-on-surface-variant">
                Every vehicle includes an SLTDA-licensed chauffeur-guide fluent in your choice of{' '}
                <span className="font-semibold text-on-surface">
                  English, Hindi, Arabic, or Spanish
                </span>
                .
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {VEHICLE_FLEET.map((vehicle) => (
                <div
                  key={vehicle.id}
                  className="flex flex-col justify-between gap-4 p-4 rounded-lg border border-outline-variant/50 bg-surface"
                >
                  <div className="flex flex-col gap-2.5">
                    {vehicle.imageUrl && (
                      <ResilientImage
                        src={vehicle.imageUrl}
                        alt={vehicle.imageAlt ?? vehicle.name}
                        className="w-full h-36 object-cover rounded-md"
                        fallbackIcon="directions_car"
                        fallbackTitle={vehicle.name}
                      />
                    )}
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-secondary">{vehicle.capacity}</span>
                      <span className="font-mono text-label-sm text-on-surface-variant">
                        {vehicle.luggage}
                      </span>
                    </div>
                    <h3 className="font-title text-title-md text-on-surface">{vehicle.name}</h3>
                    <p className="font-body text-body-md text-on-surface-variant">{vehicle.idealFor}</p>
                    <ul className="flex flex-col gap-1.5 pt-2 border-t border-outline-variant/30">
                      {vehicle.features.map((feat) => (
                        <li key={feat} className="font-body text-label-sm text-on-surface flex items-start gap-1.5">
                          <span className="material-symbols-outlined text-sm text-secondary mt-0.5" aria-hidden="true">
                            check
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectFleetVehicle(vehicle);
                      onClose();
                    }}
                    className="w-full py-2.5 px-4 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
                  >
                    Select Vehicle
                  </button>
                </div>
              ))}
              </div>
            </div>
          )}

          {modalState.type === 'airport' && (
            <div className="flex flex-col gap-4">
              <p className="font-body text-body-md text-on-surface-variant">
                All transfers include 90 minutes complimentary arrival waiting time, flight tracking, expressway tolls, and paging board meet-and-greet at Bandaranaike International Airport (CMB).
              </p>
              <div className="border border-outline-variant/50 rounded-lg overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-surface-container-low border-b border-outline-variant/50">
                    <tr>
                      <th className="py-3 px-4 font-label text-label-sm text-on-surface-variant">Destination</th>
                      <th className="py-3 px-4 font-label text-label-sm text-on-surface-variant">Drive Time</th>
                      <th className="py-3 px-4 font-label text-label-sm text-on-surface-variant">Available Vehicles</th>
                      <th className="py-3 px-4 font-label text-label-sm text-on-surface-variant text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/40">
                    {AIRPORT_ROUTES.map((route) => (
                      <tr key={route.id} className="hover:bg-surface-container-low/60">
                        <td className="py-3 px-4 font-title text-body-md text-on-surface">{route.to}</td>
                        <td className="py-3 px-4 font-body text-body-md text-on-surface-variant tabular-nums">
                          {route.duration}
                        </td>
                        <td className="py-3 px-4 font-body text-body-md text-on-surface-variant">
                          Sedan · SUV · KDH Flat / High-Roof
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              onSelectAirportRoute(route);
                              onClose();
                            }}
                            className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm hover:opacity-90 cursor-pointer whitespace-nowrap"
                          >
                            Book Route
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {modalState.type === 'core' && (
            <div className="flex flex-col gap-5">
              <p className="font-body text-body-lg text-on-surface">{modalState.service.description}</p>
              <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/40">
                <h3 className="font-title text-title-md text-on-surface mb-3">What Is Included</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {modalState.service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 font-body text-body-md text-on-surface-variant">
                      <span className="material-symbols-outlined text-lg text-secondary shrink-0" aria-hidden="true">
                        check_circle
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-outline-variant/40">
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">Indicative Pricing</span>
                  <span className="font-mono text-title-md text-on-surface tabular-nums">
                    {modalState.service.startingRate}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onApplyCoreService(modalState.service);
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-primary-container transition-colors cursor-pointer"
                >
                  <span>Pre-fill in Trip Planner</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
