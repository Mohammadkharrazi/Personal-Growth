/* eslint-disable @typescript-eslint/no-explicit-any */
import styles from "./ArticlePage.module.css";

import ArticleCard from "../../components/Articles/ArticleCard";
import NavBar from "../../components/navBar/NavBar";
import WelcomeSection from "../../components/welcomeSection/WelcomeSection";
import { useEffect, useState } from "react";
import type { articleData } from "../../@types/articles";
import { useNavigate } from "react-router";
import { getFromLocalStorage, getUserIDFromURL } from "../../helpers/helpers";
import Loader from "../../components/Loader/Loader";
import ErrorComponent from "../../components/ErrorComponent";

const API_KEY = "db735642d67a440c87d68ff141bc9f45";

function ArticlePage() {
  const navigate = useNavigate();

  const userID = getUserIDFromURL();

  useEffect(() => {
    if (!userID) navigate("/login");
  }, [userID, navigate]);

  const [articlesData, setArticlesData] = useState<articleData[]>([]);
  const [isLoding, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function getArticlData() {
      try {
        setIsLoading(true);
        setError("");

        const users = getFromLocalStorage("users");

        const userInterests = users.filter((user) => user.id === userID)[0]
          .interests;

        const randomInterestIndex = Math.floor(
          Math.random() * userInterests.length
        );

        const query =
          userInterests.length === 1
            ? userInterests[0].value
            : userInterests[randomInterestIndex].value;

        // getting data from API
        const url =
          `https://newsapi.org/v2/everything?` +
          `q=${query}&` +
          `apiKey=${API_KEY}`;

        const res = await fetch(url, { signal: controller.signal });

        if (!res.ok) throw new Error("res error");

        const data = await res.json();

        if (data.status !== "ok") throw new Error("data status error");

        // generating random numbers to get random articles on every randers
        const randomNumbers = [];
        for (let i = 0; i < 10; i++) {
          const randomNum = Math.floor(Math.random() * data.articles.length);

          randomNumbers.push(randomNum);
        }

        // pushing articles to this array
        const filteredArticles = [];
        for (const randomNum of randomNumbers) {
          filteredArticles.push(data.articles[randomNum]);
        }

        setArticlesData(filteredArticles);
        console.log(filteredArticles);
        setIsLoading(false);
        setError("");
      } catch (err: any) {
        if (err.name !== "AbortError") setError(err.message);
      }
    }
    getArticlData();

    return function () {
      controller.abort();
    };
  }, [userID]);
  return (
    <div className={styles.articlesPage}>
      <NavBar
        userID={userID}
        firstLink="Note-List"
        secLink="Expense-Tracker"
        thirdLink="Weekly-Planner"
      />
      <div className={styles.articlesContainer}>
        <WelcomeSection>
          <h2>Welcome to Articles page</h2>
          <p>
            Here you can see sugessted articles based on your interests or
            search for articles
          </p>
        </WelcomeSection>
        {isLoding && !error && <Loader />}
        {error && <ErrorComponent message={error} />}
        {!isLoding && !error && (
          <div className={styles.articleCardsContent}>
            {articlesData.map((obj, index) => (
              <ArticleCard key={index} article={obj} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ArticlePage;
