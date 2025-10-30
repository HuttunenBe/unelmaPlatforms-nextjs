// app/blog/page.tsx (Updated)

import { getBlogPosts } from "@/lib/strapi";
// import Image from "next/image"; // No longer needed here
// import type { Blog } from "@/types/blog.types"; // No longer strictly needed here

// 👈 1. IMPORT THE NEW CLIENT COMPONENT
import BlogSearchAndList from "@/components/Blog/BlogSearchAndList"; 

export default async function BlogPage() {
  const blogs = await getBlogPosts();

  // You can keep this log for server debugging
  console.log(blogs) 
  
  return (
    // 👈 2. RENDER THE CLIENT COMPONENT, PASSING DATA AND THE URL
    <BlogSearchAndList 
      initialBlogs={blogs} 
      strapiUrl={process.env.STRAPI_URL || ''}
    />
  );
}