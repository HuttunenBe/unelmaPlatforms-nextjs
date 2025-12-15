'use client';
import { useState } from 'react';

export const MapDisplay = () => {
  const locations = {
    Estonia: 'Viru väljak 10111, Tallinn, Estonia',
    Espoo: 'Espoo, Finland',
    Canada: '215 Anne Street N, Barrie, Ontario, Canada',
    Nepal: 'Ratnanagar, Chitwan 44204, Nepal',
    USA: 'United States',
  };

  const [selectedLocations, setSelectedLocations] =
    useState<keyof typeof locations>('Estonia');

  const [mapType, setMapType] = useState('m');

  const map = `https://www.google.com/maps?q=${encodeURIComponent(
    locations[selectedLocations],
  )}&t=${mapType}&z=5&ie=UTF8&iwloc=&output=embed`;

  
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
