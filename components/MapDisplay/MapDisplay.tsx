'use client';
import { useState } from 'react';

export const MapDisplay = () => {
  const locations = {
    Estonia: 'Viru väljak 10111, Tallinn, Estonia',
    Nepal: 'Ratnanagar, Chitwan 44204, Nepal',
    Canada: '215 Anne Street N, Barrie, Ontario, Canada',
  };

  const [selectedLocations, setSelectedLocations] =
    useState<keyof typeof locations>('Estonia');

  const [mapType, setMapType] = useState('m');

  const map = `https://www.google.com/maps?q=${encodeURIComponent(
    locations[selectedLocations],
  )}&t=${mapType}&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <div>
      <div className="flex gap-2 mb-3 ml-2">
        <div className="flex flex-col">
          <label className="text-m mb-1  text-gray-800 font-bold">
            Location
          </label>
          <select
            value={selectedLocations}
            onChange={e =>
              setSelectedLocations(e.target.value as keyof typeof locations)
            }
            className="p-2 border rounded text-sm bg-white text-gray-800"
          >
            {Object.keys(locations).map(key => (
              <option key={key} value={key}>
                {key}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-m mb-1 text-gray-800 font-bold">
            Map Type
          </label>
          <select
            value={mapType}
            onChange={e => setMapType(e.target.value)}
            className="border rounded p-2  text-sm bg-white text-gray-800"
          >
            <option value="m">Roadmap</option>
            <option value="k">Satellite</option>
            <option value="h">Hybrid</option>
            <option value="p">Terrain</option>
          </select>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mt-3 mb-3 ml-2 ">
        {Object.keys(locations).map(key => (
          <button
            key={key}
            value={key}
            onClick={() => setSelectedLocations(key as keyof typeof locations)}
            className="px-3 py-1 border rounded text-sm text-gray-800cursor-pointer"
          >
            {key}
          </button>
        ))}
      </div>
      <iframe
        title={`Map ${selectedLocations}`}
        width="100%"
        height="212%"
        loading="lazy"
        className="transition-opacity duration-500 opacity-100 rounded-2xl"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src={map}
      />
    </div>
  );
};

/*'use client';

import { GoogleMap, Marker } from '@react-google-maps/api';

const defaultMapContainerStyle = {
  width: '100%',
  height: '100vh',
  borderRadius: '15px 0px 0px 15px',
};

const defaultMapCenter = {
  lat: 35.8799866,
  lng: 76.5048004,
};

const defaultMapZoom = 2.5;

const defaultMapOptions = {
  zoomControl: true,
  tilt: 0,
  gestureHandling: 'auto',
  mapTypeId: 'roadmap',
};

const mapLocations = [
  { name: 'Tallinn, Estonia', position: { lat: 59.437, lng: 24.7536 } },
  { name: 'Espoo, Finland', position: { lat: 60.2055, lng: 24.6559 } },
  { name: 'Colorado, USA', position: { lat: 39.5501, lng: -105.7821 } },
  { name: 'Chitwan, Nepal', position: { lat: 27.5291, lng: 84.3542 } },
];

export const MapComponent = () => {
  return (
    <div className="w-full">
      <GoogleMap
        mapContainerStyle={defaultMapContainerStyle}
        center={defaultMapCenter}
        zoom={defaultMapZoom}
        options={defaultMapOptions}
      >
        {mapLocations.map(location => (
          <Marker
            key={location.name}
            position={location.position}
            title={location.name}
          />
        ))}
      </GoogleMap>
    </div>
  );
};
*/
