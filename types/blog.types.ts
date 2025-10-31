export interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  author?: { name: string };
  category?: { name: string };
  image?: { url: string; alternativeText?: string };
  publishedDate: Date;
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