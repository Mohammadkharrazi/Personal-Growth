/* eslint-disable @typescript-eslint/no-explicit-any */
import styles from "./ArticlePage.module.css";

import ArticleCard from "../../components/Articles/ArticleCard";
import NavBar from "../../components/navBar/NavBar";
import Loader from "../../components/Loader/Loader";
import ErrorComponent from "../../components/ErrorComponent";
import WelcomeSection from "../../components/welcomeSection/WelcomeSection";
import { useEffect, useState } from "react";
import type { articleData, user } from "../../@types/articles";
import { useNavigate } from "react-router";
import { getFromLocalStorage, getUserIDFromURL } from "../../helpers/helpers";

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
  const [user, setUser] = useState<user>();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function getArticlData() {
      try {
        setIsLoading(true);
        setError("");

        const users: user[] = getFromLocalStorage("users");

        const user = users.filter((obj) => obj.id === userID)[0];
        setUser(user);

        // getting data from API
        const url =
          `https://newsapi.org/v2/everything?` +
          `q=${query ? query : user.interests[0].value}&` +
          `apiKey=${API_KEY}`;

        const res = await fetch(url, { signal: controller.signal });

        if (!res.ok)
          throw new Error("It was an error fetching articles, try again");

        const data = await res.json();

        if (data.status !== "ok")
          throw new Error("An error occurred, try again");

        if (data.articles.length === 0)
          throw new Error("Could not find any articles based on this query");

        // generating random numbers to get random articles on every renders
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
  }, [userID, query]);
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
          <p>Here you can see suggested articles based on your interests</p>
        </WelcomeSection>
        {isLoding && !error && <Loader />}
        {error && (
          <>
            <select
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={styles.dropdown}
            >
              <option defaultChecked disabled value="">
                Filter your articles based on your interests
              </option>
              {user?.interests.map((obj) => (
                <option key={obj.id} value={obj.value}>
                  {obj.value}
                </option>
              ))}
            </select>
            <ErrorComponent message={error} />
          </>
        )}
        {!isLoding && !error && (
          <>
            <select
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className={styles.dropdown}
            >
              <option defaultChecked disabled value="">
                Filter your articles based on your interests
              </option>
              {user?.interests.map((obj) =>
                obj.value ? (
                  <option key={obj.id} value={obj.value}>
                    {obj.value}
                  </option>
                ) : undefined
              )}
            </select>
            <div className={styles.articleCardsContent}>
              {articlesData.map((obj, index) => (
                <ArticleCard key={index} article={obj} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ArticlePage;
