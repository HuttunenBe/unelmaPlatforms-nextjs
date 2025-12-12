'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  value?: string;
}

export default function SearchBar({
  onSearch,
  placeholder,
  value = '',
}: SearchBarProps) {
  const t = useTranslations('Common');

  const [searchTerm, setSearchTerm] = useState(value);

  useEffect(() => {
    setSearchTerm(value);
  }, [value]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSearch(searchTerm.trim());
  };

  const resolvedPlaceholder = placeholder ?? t('searchPlaceholder');
  const searchLabel = t('search');

  return (
    <form onSubmit={handleFormSubmit} className="w-full flex justify-center">
      <div
        className="
          flex w-64 sm:w-72 
          overflow-hidden 
          rounded-md 
          border border-white-shade-20
          bg-white
          p-[2px]
        "
      >
        <div className="flex w-full overflow-hidden rounded-md bg-white/10">
          <input
            type="search"
            placeholder={resolvedPlaceholder}
            value={searchTerm}
            onChange={handleChange}
            aria-label={resolvedPlaceholder}
            className="
              flex-1 
              bg-white/90
              px-2 py-1 text-xs
              sm:px-3 sm:py-2 sm:text-sm
              text-black placeholder-gray-400
              focus:outline-none
            "
          />

          <button
            type="submit"
            aria-label={searchLabel}
            className="
              relative inline-flex items-center justify-center overflow-hidden
              px-3 py-1 text-xs
              sm:px-4 sm:py-2 sm:text-sm
              text-white bg-primary hover:bg-primary
              rounded-r-md 
              transition duration-300 ease-out group
            "
          >
            <span
              className="
                absolute inset-0 flex items-center justify-center
                w-full h-full 
                duration-300 -translate-x-full
                bg-primary text-white group-hover:translate-x-0 ease-out
              "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                />
              </svg>
            </span>

            <span
              className="
                absolute flex items-center justify-center
                w-full h-full text-white
                transition-all duration-300 transform
                group-hover:translate-x-full ease-out
              "
            >
              {searchLabel}
            </span>

            <span className="relative invisible">{searchLabel}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
