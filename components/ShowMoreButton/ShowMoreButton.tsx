'use client';
import { useState } from 'react';
import { ShowMoreButtonTypes } from '@/types/blog.types';

export default function ShowMoreButton({ data }: ShowMoreButtonTypes) {
  const [showAll, setShowAll] = useState(false);
  const itemsToShow = showAll ? data : data.slice(0, 5);

  return (
    <div>
      {itemsToShow.map((item, index) => (
        <p key={index}>{item}</p>
      ))}

      {data.length && (
        <button onClick={() => setShowAll(prev => !prev)}>
          {showAll ? 'See Less' : 'See More'}
        </button>
      )}
    </div>
  );
}

//       <ShowMoreButton data={mockDataShowMore} /> How to Pass!!!
