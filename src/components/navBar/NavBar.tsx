import styles from "./NavBar.module.css";
import type { FC } from "react";
import { NavLink } from "react-router";

const NavBar: FC<{
  firstLink: string;
  secLink: string;
  thirdLink: string;
  fourthLink?: string;
  userID: string | null;
}> = function ({ firstLink, secLink, thirdLink, fourthLink, userID }) {
  return (
    <nav className={styles.navBar}>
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
        <NavLink
          to={`/${firstLink}?user_id=${userID}`}
          className={styles.navLink}
        >
          {firstLink.split("-").join(" ")}
        </NavLink>
        <NavLink
          to={`/${secLink}?user_id=${userID}`}
          className={styles.navLink}
        >
          {secLink.split("-").join(" ")}
        </NavLink>
        <NavLink
          to={`/${thirdLink}?user_id=${userID}`}
          className={styles.navLink}
        >
          {thirdLink.split("-").join(" ")}
        </NavLink>
        {fourthLink && (
          <NavLink
            to={`/${fourthLink}?user_id=${userID}`}
            className={styles.navLink}
          >
            {fourthLink.split("-").join(" ")}
          </NavLink>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
