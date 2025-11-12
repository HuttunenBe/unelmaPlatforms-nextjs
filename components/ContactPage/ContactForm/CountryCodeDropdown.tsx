'use client';

import { FC, useState } from 'react';
import { CountryPhoneCode } from './CountryPhoneCode'; 
import { CountryNumbers } from '@/types/contact.types'; 

interface CountryCodeDropdownProps {

  onCodeChange: (code: string) => void; 
}


const getFlagEmoji = (countryCode: string): string => {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0)); // 127397 is the base for regional indicator symbols
  
  return String.fromCodePoint(...codePoints);
};

const CountryCodeDropdown: FC<CountryCodeDropdownProps> = ({ onCodeChange }) => {
  
 
  const defaultCode = CountryPhoneCode.find(c => c.phoneCode === '+358') || CountryPhoneCode[0];
  const [selectedCountry, setSelectedCountry] = useState<CountryNumbers>(defaultCode);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newCode = event.target.value;
    const newCountry = CountryPhoneCode.find(c => c.phoneCode === newCode);
    
    if (newCountry) {
        setSelectedCountry(newCountry);
        onCodeChange(newCountry.phoneCode);
    }
  };

  return (
    <div className="relative h-full">
      <label htmlFor="country-code" className="sr-only">Country Code</label>
      
     
      <div 
        className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-2 pr-4 
                   bg-gray-50 rounded-l-md border border-gray-300 border-r-0 text-gray-900 h-full w-full"
      >
        <span className="font-medium flex items-center gap-2">
         
          {getFlagEmoji(selectedCountry.countryCode)}
          
          
          {selectedCountry.phoneCode}
        </span>
      </div>
      
      
      <select
        id="country-code"
        name="countryCode"
        value={selectedCountry.phoneCode} 
        onChange={handleChange}
       
        className="block w-full appearance-none rounded-l-md border border-gray-300 py-3 pl-24 pr-8 
                   bg-transparent opacity-0 absolute top-0 left-0 
                   focus:ring-blue-500 focus:border-blue-500 sm:text-sm cursor-pointer h-full"
        aria-label="Select Country Dialing Code"
      >
        {CountryPhoneCode.map((country) => (
          <option key={country.phoneCode} value={country.phoneCode}>
            {`${getFlagEmoji(country.countryCode)} ${country.phoneCode} (${country.countryName})`}
          </option>
        ))}
      </select>
      
     
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-1">
        <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
};

export default CountryCodeDropdown;