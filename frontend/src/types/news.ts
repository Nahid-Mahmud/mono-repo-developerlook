// shared types for news-related data fetched from backend

export interface Article {
  article_id: string;
  link: string;
  title: string;
  description: string | null;
  content: string;
  keywords?: string[] | null;
  creator?: string[] | null;
  language?: string;
  country?: string[] | null;
  category?: string[] | null;
  datatype?: string;
  pubDate: string;
  pubDateTZ?: string;
  fetched_at?: string;
  image_url?: string | null;
  video_url?: string | null;
  source_id?: string;
  source_name?: string;
  source_priority?: number;
  source_url?: string;
  source_icon?: string;
  sentiment?: string;
  sentiment_stats?: string;
  ai_tag?: string;
  ai_region?: string;
  ai_org?: string;
  ai_summary?: string;
  duplicate?: boolean;
}

export interface NewsApiResponse {
  data: Article[];
  meta?: {
    total: number;
    page?: number;
    limit?: number;
    totalPages?: number;
    [key: string]: unknown;
  };
}

// parameters accepted by the backend news-data endpoint
export interface GetNewsParams {
  searchTerm?: string;
  page?: number;
  limit?: number;

  // additional filters supported by backend
  startDate?: string; // ISO date string
  endDate?: string; // ISO date string
  author?: string;
  language?: string;
  country?: string;
  category?: string; // comma-separated list
  datatype?: string;
}
