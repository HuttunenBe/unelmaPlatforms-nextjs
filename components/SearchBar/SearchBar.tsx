
'use client'; 

import React, { useState } from 'react';


interface SearchBarProps {
 
  onSearch: (query: string) => void;
  
  placeholder?: string;
}

export default function SearchBar({ onSearch, placeholder = "Search..." }: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    setSearchTerm(query);
    onSearch(query);
  };

  const handleFormSubmit = (event: React.FormEvent) => {
   
    event.preventDefault();
  };

  return (
    <form className="searchBarForm" onSubmit={handleFormSubmit}>
      <input
        type="text"
        placeholder={placeholder}
        value={searchTerm}
        onChange={handleChange}
        className="searchBarInput" 
        aria-label={placeholder}
      />
    </form>
  );
}