'use client'; 

import React, { useState, useMemo } from 'react';
import SearchBar from '@/components/SearchBar/SearchBar';
import Image from "next/image";
import Link from "next/link";
import type { Blog } from "@/types/blog.types";

interface BlogSearchAndListProps {
  initialBlogs: Blog[]; 
  strapiUrl: string;    
}

export default function BlogSearchAndList({ initialBlogs, strapiUrl }: BlogSearchAndListProps) {
  const [searchQuery, setSearchQuery] = useState('');

  

  const filteredBlogs = useMemo(() => {
    if (!searchQuery) {
      return initialBlogs;
    }
    const query = searchQuery.toLowerCase();
    
    return initialBlogs.filter(b => 
      b.title.toLowerCase().includes(query) ||
      b.excerpt.toLowerCase().includes(query)
    );
  }, [initialBlogs, searchQuery]);


  
  return (
    <div>
      
      <SearchBar onSearch={setSearchQuery} /> 
      
      <h1>Blog</h1>
      
      {filteredBlogs.length > 0 ? (
        filteredBlogs.map((b: Blog) => (
          
          <div key={b.id}>
            <h2>{b.title}</h2>
            {b.image?.url && (
              <Image
                width={100}
                height={100}
                alt={b.title}
                src={`${strapiUrl}${b.image?.url}`}
                unoptimized={true}
              />
            )}
            <p>{b.excerpt}</p>
            <p>{b.author?.name}</p>
            <p>{b.category?.name}</p>
            <p className="text-sm text-gray-500">
              Published: {b.publishedDate ? new Date(b.publishedDate).toLocaleDateString() : 'Unknown'}
            </p>
            <Link href={`/blog/${b.slug}`}>Read more</Link>
          </div>
        ))
      ) : (
        <p style={{ textAlign: 'center', marginTop: '40px' }}>
            No blog posts found matching {`"${searchQuery}"`}.
        </p>
      )}
    </div>
  );
}