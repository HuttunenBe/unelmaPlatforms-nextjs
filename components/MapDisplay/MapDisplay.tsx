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

  return (
    <div>
      <select
        value={selectedLocations}
        onChange={e =>
          setSelectedLocations(e.target.value as keyof typeof locations)
        }
      >
        {Object.keys(locations).map(key => (
          <option key={key} value={key}>
            {key}
          </option>
        ))}
      </select>

      <iframe
        title={`Map ${selectedLocations}`}
        width="100%"
        height="400"
        loading="lazy"
        style={{ border: 0 }}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps?q=${encodeURIComponent(
          locations[selectedLocations]
        )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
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
