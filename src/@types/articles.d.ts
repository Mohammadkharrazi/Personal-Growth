import type { interest } from "./profile";

export interface articleData {
  title: string;
  author: string;
  content: string;
  description: string;
  publishedAt: string;
  url: string;
  urlToImage: string;
}

export interface propsForArticleCard {
  article: articleData;
}

export interface user {
  email: string;
  password: string;
  id: string;
  profilePicPath: string;
  firstName: string;
  lastName: string;
  features: string[];
  interests: interest[];
}
