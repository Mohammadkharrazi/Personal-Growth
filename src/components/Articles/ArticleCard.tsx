import type { FC } from "react";
import styles from "./ArticleCard.module.css";
import type { propsForArticleCard } from "../../@types/articles";
import { formatDate } from "../../helpers/helpers";

const ArticleCard: FC<propsForArticleCard> = function (articleData) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <a className={styles.title} href={articleData.article.url}>
            {articleData.article.title}
          </a>
          {articleData.article.author && (
            <p className={styles.name}>By {articleData.article.author}</p>
          )}
        </div>
        <img
          src={articleData.article.urlToImage}
          className={styles.image}
        ></img>
      </div>
      <p className={styles.description}>{articleData.article.content}</p>
      <dl className={styles.postInfo}>
        <div className={styles.cr}>
          <dt className={styles.dt}>Published</dt>
          <dd className={styles.dd}>
            {formatDate(articleData.article.publishedAt)}
          </dd>
        </div>
        {/* <div className={styles.cr}>
          <dt className={styles.dt}>Reading time</dt>
          <dd className={styles.dd}>3 minute</dd>
        </div> */}
      </dl>
    </div>
  );
};

export default ArticleCard;
