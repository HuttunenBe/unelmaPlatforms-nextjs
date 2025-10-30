import { getBlogPosts } from "@/lib/strapi";
import BlogSearchAndList from "@/components/Blog/BlogSearchAndList"; 

export default async function BlogPage() {
  const blogs = await getBlogPosts();

  return (
   
    <BlogSearchAndList 
      initialBlogs={blogs} 
      strapiUrl={process.env.STRAPI_URL || ''}
    />
  );
}