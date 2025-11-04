'use client';
import { useState } from 'react';
import { Blog } from '@/types/blog.types';

interface ShowMoreButtonProps {
  data: Blog[];
}

export default function ShowMoreButton({ data }: ShowMoreButtonProps) {
  const [showAll, setShowAll] = useState(false);
  const itemsToShow = showAll ? data : data.slice(0, 3);

  return (
    <div>
      {itemsToShow.map(blog => (
        <div key={blog.id}>
          <h3>{blog.title}</h3>
          <p>{blog.excerpt}</p>
          <p>{blog.category?.name}</p>
          <p>{blog.author?.name}</p>
          <p>
            Date:{' '}
            {blog.publishedDate
              ? blog.publishedDate.toLocaleDateString()
              : 'No date found'}
          </p>
        </div>
      ))}{' '}
      {/*defaults? what happens if no data found*/}
      {data.length && (
        <button onClick={() => setShowAll(prev => !prev)}>
          {showAll ? 'See Less' : 'See More'}
        </button>
      )}
    </div>
  );
}

//<ShowMoreButton data={mockDataShowMore} /> How to Pass!!!   <ShowMoreButton data={mockDataBlogTypes} />
