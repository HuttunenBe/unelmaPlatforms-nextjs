'use client';

export const Map = ({
  location = 'Viru väljak 10111 Tallinn, Estonia',
  zoom = 15,
}: {
  location?: string;
  zoom?: number;
}) => {
  return (
    <div>
      <iframe
        title={`Unelma Estonian ${location}`}
        width="100%"
        height="400px"
        loading="lazy"
        style={{ border: 0 }}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps?q=${encodeURIComponent(
          location
        )}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`}
      ></iframe>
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
