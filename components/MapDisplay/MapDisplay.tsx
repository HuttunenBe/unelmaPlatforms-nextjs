'use client';

import { useMemo } from 'react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';

import type { LocationKey } from '@/components/ContactPage/locations';
import { LOCATIONS } from '@/components/ContactPage/locations';

const markerIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

type Props = {
  selectedLocation: LocationKey;
  onChangeLocation: (key: LocationKey) => void;
};

export const MapDisplay = ({ selectedLocation, onChangeLocation }: Props) => {
  const active = LOCATIONS[selectedLocation];

  const tiles = useMemo(
    () => ({
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; OpenStreetMap contributors',
    }),
    [],
  );

  return (
    <div className="w-full relative z-0">
      <div className="w-full h-[65vh] md:h-[85vh] relative overflow-hidden">
        {/* LOCATION BUTTONS */}
        <div className="absolute top-6 left-25 z-50 pointer-events-none">
          <div className="pointer-events-auto flex flex-wrap gap-3">
            {(Object.keys(LOCATIONS) as LocationKey[]).map(key => {
              const isActive = key === selectedLocation;

              return (
                <button
                  key={key}
                  onClick={() => onChangeLocation(key)}
                  className={`
                    group relative inline-flex items-center justify-center
                    overflow-hidden rounded-lg
                    px-3 py-2 text-xs font-semibold
sm:px-4 sm:py-2.5 sm:text-sm
md:px-6 md:py-3
                    transition-colors duration-300 ease-out
                    ${
                      isActive
                        ? 'bg-white text-primary'
                        : 'bg-primary text-white hover:text-primary'
                    }
                  `}
                >
                  {!isActive && (
                    <span
                      className="
                        absolute inset-0 w-0 rounded-lg bg-white
                        transition-[width] duration-300 ease-out
                        group-hover:w-full
                      "
                    />
                  )}

                  <span className="relative z-10">{LOCATIONS[key].name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MAP */}
        <MapContainer
          key={selectedLocation}
          center={active.center}
          zoom={active.zoom}
          scrollWheelZoom={false}
          className="w-full h-full"
        >
          <TileLayer url={tiles.url} attribution={tiles.attribution} />
          <Marker position={active.center} icon={markerIcon} />
        </MapContainer>

        {/* GET DIRECTIONS */}
        <div className="absolute left-25 bottom-16 inset-x-6 bottom-6 z-50 pointer-events-none">
          <div className="pointer-events-auto inline-block">
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${active.center[0]},${active.center[1]}`}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group relative inline-flex items-center justify-center
                overflow-hidden rounded-lg
                bg-primary text-white
                px-4 py-2.5 text-sm
sm:px-6 sm:py-3 sm:text-base
md:px-8 md:py-4 font-semibold
                transition-colors duration-300 ease-out
                hover:text-primary
              "
            >
              <span
                className="
                  absolute inset-0 w-0 rounded-lg bg-white
                  transition-[width] duration-300 ease-out
                  group-hover:w-full
                "
              />
              <span className="relative z-10 flex items-center gap-2">
                Get Directions →
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
