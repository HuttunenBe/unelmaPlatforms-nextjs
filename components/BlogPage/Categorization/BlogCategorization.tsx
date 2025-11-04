'use client';

import { useState } from 'react';
import BlogCategoryButtons from './BlogCategoryButtons';
import { Blog, CategorizationProps } from '@/types/blog.types';
import ShowMoreButton from '../../Common/ShowMoreButton/ShowMoreButton';

const BlogCategorization = ({ blogs }: CategorizationProps) => {
  const [type, setType] = useState<string | null>(null);

  const filteredBlogs = blogs
    .filter(blog => (type ? blog.category?.name === type : true))
    .sort(
      (a, b) =>
        new Date(b.publishedDate).getTime() -
        new Date(a.publishedDate).getTime(),
    );

  /*const filteredBlogs = blogs.filter(blog => {
    const matchType = type ? blog.category?.name === type : true;
    return matchType;
  });*/

  return (
    <div>
      <BlogCategoryButtons setType={setType} />
      <div>
        {filteredBlogs.map(blog => (
          <div key={blog.id}>
            <h3>{blog.title}</h3>
            <p>Category: {blog.category?.name}</p>{' '}
            {/**Add defaults here in case not found */}
            {/**Add all needed fields */}
            <p>{blog.excerpt}</p>
            <p>Author: {blog.author?.name}</p>
            <p>
              Date:{' '}
              {blog.publishedDate
                ? blog.publishedDate.toLocaleDateString()
                : 'No date found'}
            </p>
          </div>
        ))}
      </div>
      {/*<ShowMoreButton data={filteredBlogs} />*/}
    </div>
  );
};

export default BlogCategorization;

// <Categorization blogs={mockDataBlogTypes} /> How to Pass!!!
