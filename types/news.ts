// types/news.ts
export interface NewsAuthor {
  id: string;
  name: string;
  avatar?: string;
  role?: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: NewsAuthor;
  featuredImage?: string;
  readTime: number;
  publishedDate: string;
  updatedDate?: string;
  tags: string[];
  views: number;
  likes: number;
  comments: number;
  isFeatured: boolean;
  isTrending: boolean;
  relatedArticles?: string[];
}

export interface NewsCategory {
  id: string;
  name: string;
  slug: string;
  count: number;
  color: string;
}

export interface NewsResponse {
  articles: NewsArticle[];
  categories: NewsCategory[];
  total: number;
  page: number;
  limit: number;
}