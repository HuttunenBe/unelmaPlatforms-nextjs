export interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  author?: { name: string };
  category?: { name: string };
  image?: { url: string; alternativeText?: string };
  publishedAt: Date;
  tags?: BlogTag[];
}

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
  initialTag?: string;
}

export interface BlogTag {
  id: number;
  name: string;
  slug: string;
}

export interface BlogTagsProps {
  tags?: BlogTag[];
  className?: string;
}