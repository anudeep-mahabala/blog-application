interface CoverImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}

interface Author {
  id: string;
  name: string;
  role: string;
  avatar_url: string;
  bio: string;
}

interface Engagement {
  views: number;
  likes: number;
  comments_count: number;
  bookmarks: number;
}

interface SEO {
  meta_title: string;
  meta_description: string;
  canonical_url: string;
}

export type Blog = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;
  cover_image: CoverImage;
  author: Author;
  category: string;
  tags: string[];
  status: string;
  is_featured: boolean;
  reading_time_minutes: number;
  word_count: number;
  published_at: string | null;
  updated_at: string;
  engagement: Engagement;
  seo: SEO;
};
