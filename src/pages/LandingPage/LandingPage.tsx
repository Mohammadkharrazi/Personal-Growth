import { NavLink } from "react-router";
import styles from "./LandingPage.module.css";

function LandingPage() {
  return (
    <div className={styles.landingPage}>
      <nav className={styles.navbar}>
        <div className={styles.navLeft}>
          <div className={styles.logo}>
            <div className={styles.logoCircle}>
              <img
                className={styles.logoImg}
                src="../../../public/assets/logo-removebg-preview.png"
              />
            </div>
            <span className={styles.logoName}>LevelUp</span>
          </div>
        </div>
        <div className={styles.navRight}>
          <NavLink to="Expense-Tracker">
            {/* <button className={`${styles.authButton} ${styles.loginBtn}`}>
              Login
            </button>
          </NavLink>
          <NavLink to="signup">
            <button className={`${styles.authButton} ${styles.signupBtn}`}>
              Sign Up
            </button> */}
            <button className={`${styles.authButton} ${styles.signupBtn}`}>
              Open the App
            </button>
          </NavLink>
        </div>
      </nav>

      <div className={styles.landingContent}>
        <div className={styles.landingHero}>
          <h1 className={styles.landingTitle}>Level Up Your Life</h1>
          <p className={styles.landingDescription}>
            Take control of your personal growth with our intuitive app that
            helps you track expenses, plan your weekly goals, build positive
            habits, and manage your to-do list—all in one seamless experience.
            Stay mindful and organized by setting daily intentions, monitoring
            your spending, and celebrating small wins. Whether you're building
            discipline, improving financial health, or simply staying on top of
            your tasks, this app empowers you to grow intentionally. Designed
            with simplicity and purpose, it’s your personal companion for a more
            balanced, goal-driven life.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
