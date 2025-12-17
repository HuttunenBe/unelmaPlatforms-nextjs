export type LocationKey = 'Estonia' | 'Canada' | 'Nepal' | 'USA';

export type LocationConfig = {
  name: string;
  center: [number, number];
  zoom: number;
  address: {
    line1: string;
    line2: string;
  };
  phones: string[];
};

export const LOCATIONS: Record<LocationKey, LocationConfig> = {
  Estonia: {
    name: 'Estonia',
    center: [59.4369, 24.7536],
    zoom: 14,
    address: {
      line1: 'Viru väljak',
      line2: '10111 Tallinn, Estonia',
    },
    phones: ['+358(0)449889771 (EU)'],
  },
  Canada: {
    name: 'Canada',
    center: [44.4014, -79.6903],
    zoom: 14,
    address: {
      line1: '215 Anne Street N',
      line2: 'Barrie, Ontario, Canada',
    },
    phones: ['+1(705)790-8047 (CA)'],
  },
  Nepal: {
    name: 'Nepal',
    center: [27.5886, 84.5077],
    zoom: 14,
    address: {
      line1: 'Ratnanagar',
      line2: 'Chitwan 44204, Nepal',
    },
    phones: ['+977 56-562130 (NE)'],
  },
  USA: {
    name: 'USA',
    center: [40.0494, -105.2826],
    zoom: 14,
    address: {
      line1: '4500 19th St',
      line2: 'Boulder, Colorado 80304, United States',
    },
    phones: ['+13027037343 (USA)'],
  },
};
