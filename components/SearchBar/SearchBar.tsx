'use client'; 

import React, { useState, useEffect } from 'react';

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
      className="flex items-center w-full max-w-md border border-gray-300 rounded-md overflow-hidden bg-white shadow-sm focus-within:ring-2 focus-within:ring-blue-500 transition-all"
    >
      <input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={handleChange}
        aria-label={placeholder}
        className="flex-grow px-3 py-2 text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
      />

      <button
        type="submit"
        className="px-3 py-2 text-gray-600 hover:text-gray-900 transition-colors"
        aria-label="Search"
      >
        🔎
      </button>
    </form>
  );
}
