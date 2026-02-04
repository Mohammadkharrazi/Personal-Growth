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
