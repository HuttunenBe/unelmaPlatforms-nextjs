'use client';

import { FC, useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { CountryPhoneCode } from './CountryPhoneCode';
import { CountryNumbers } from '@/types/contact.types';

interface CountryCodeDropdownProps {
  onCodeChange: (code: string) => void;
}

const getFlagEmoji = (countryCode: string): string => {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));

  return String.fromCodePoint(...codePoints);
};

const CountryCodeDropdown: FC<CountryCodeDropdownProps> = ({
  onCodeChange,
}) => {
  const defaultCode =
    CountryPhoneCode.find(c => c.phoneCode === '+358') || CountryPhoneCode[0];
  const [selectedCountry, setSelectedCountry] =
    useState<CountryNumbers>(defaultCode);

  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const comboboxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onCodeChange(defaultCode.phoneCode);
  }, [defaultCode.phoneCode, onCodeChange]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        comboboxRef.current &&
        !comboboxRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setQuery('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCountries = useMemo(() => {
    if (!query) return CountryPhoneCode;

    const lowerQuery = query.toLowerCase();

    return CountryPhoneCode.filter(
      country =>
        country.countryName.toLowerCase().startsWith(lowerQuery) ||
        country.countryCode.toLowerCase().startsWith(lowerQuery) ||
        country.phoneCode.startsWith(query),
    );
  }, [query]);

  const handleSelect = useCallback(
    (country: CountryNumbers) => {
      setSelectedCountry(country);
      onCodeChange(country.phoneCode);
      setQuery('');
      setIsOpen(false);
    },
    [onCodeChange],
  );

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setQuery(value);
    setIsOpen(true);
  };

  const handleInputClick = () => {
    setQuery('');
    setIsOpen(true);
  };

  const inputValue = useMemo(() => {
    if (isOpen) {
      return query;
    }

    return `${getFlagEmoji(selectedCountry.countryCode)} ${selectedCountry.phoneCode}`;
  }, [query, selectedCountry, isOpen]);

  return (
    <div className="relative h-full" ref={comboboxRef}>
      <label htmlFor="country-code-search" className="sr-only">
        Search Country Code
      </label>

      {/* VISIBLE INPUT */}
      <input
        id="country-code-search"
        type="text"
        name="countryCodeSearch"
        placeholder={`${getFlagEmoji(selectedCountry.countryCode)} ${selectedCountry.phoneCode}`}
        value={inputValue}
        onChange={handleInputChange}
        onClick={handleInputClick}
        className="block w-full appearance-none rounded-l-md border border-white-shade-30 py-3 pl-3 pr-8 text-white-shade-30
                   focus:ring-blue-500 focus:border-blue-500 bg-gray-50 cursor-pointer h-full"
        autoComplete="off"
        role="combobox"
        aria-expanded={isOpen}
        aria-controls="country-code-list"
        aria-autocomplete="list"
      />

      {/* CUSTOM ARROW */}
      <div
        className="absolute inset-y-0 right-0 flex items-center pr-1 cursor-pointer"
        onClick={handleInputClick}
      >
        <svg
          className="h-4 w-4 text-white-shade-40"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>

      {isOpen && (
        <div
          className="absolute z-50 mt-1 w-[300px] max-h-60 overflow-y-auto bg-white 
                     rounded-md shadow-lg border border-gray-300 left-0"
          id="country-code-list"
          role="listbox"
        >
          {filteredCountries.length > 0 ? (
            <ul className="py-1">
              {filteredCountries.map(country => (
                <li
                  key={`${country.countryCode}-${country.phoneCode}`}
                  className="px-4 py-2 text-sm cursor-pointer hover:bg-blue-100 flex items-center justify-between"
                  onClick={() => handleSelect(country)}
                  role="option"
                  aria-selected={
                    country.phoneCode === selectedCountry.phoneCode
                  }
                >
                  <span className="flex items-center">
                    <span className="mr-2 w-6 text-center">
                      {getFlagEmoji(country.countryCode)}
                    </span>
                    <span className="mr-2 min-w-[50px]">
                      {country.phoneCode}
                    </span>
                    <span className="text-gray-500 truncate">
                      {country.countryName}
                    </span>
                  </span>
                  {country.phoneCode === selectedCountry.phoneCode && (
                    <svg
                      className="h-4 w-4 text-blue-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 13.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-3 text-sm text-gray-500">
              No results found.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CountryCodeDropdown;
