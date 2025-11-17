'use client';

import React, { useState, useEffect } from 'react';
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  value?: string;
}

export default function SearchBar({
  onSearch,
  placeholder = "Search...",
  value = "",
}: SearchBarProps) {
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

  return (
    <form
      onSubmit={handleFormSubmit}
      className="
        flex items-center w-full 
        rounded-xl bg-white 
        border border-gray-300 shadow-sm overflow-hidden
        focus-within:ring-2 focus-within:ring-[#0E2839] transition
        max-w-full sm:max-w-md
      "
    >
      <input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={handleChange}
        aria-label={placeholder}
        className="
          grow px-3 py-2 sm:px-4 sm:py-2 text-sm 
          text-[#0E2839] placeholder-[#8E8B8B]
          focus:outline-none truncate
        "
      />

      <button
        type="submit"
        className="
          w-10 sm:w-auto px-3 sm:px-4 py-2 
          bg-[#0E2839] text-white flex items-center justify-center
          hover:bg-[#0B1F2C] transition cursor-pointer
        "
        aria-label="Search"
      >
        <MagnifyingGlassIcon className="w-5 h-5" />
      </button>
    </form>
  );
}
