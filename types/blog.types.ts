export interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  author?: { name: string };
  category?: { name: string };
  image?: { url: string; alternativeText?: string };
  publishedAt: Date;
  //date? 
}


/*export interface ShowMoreButtonTypes {
  data: string[];
} // For mockup data. Remove later.*/

export interface ShowMoreButtonProps {
  data: Blog[];
}

export interface CategorizationProps {
  blogs: Blog[];
}

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
}

export interface BlogSearchAndListProps {
  initialBlogs: Blog[];
  strapiUrl: string;
  initialSearch?: string;
  categories: BlogCategory[];
  initialCategory?: string;
}