export interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  author?: { name: string };
  category?: { name: string };
  image?: { url: string; alternativeText?: string };
  publishedDate: Date;
}


export interface ShowMoreButtonTypes {
  data: string[];
}

export interface CategorizationProps {
  blogs: Blog[];
}