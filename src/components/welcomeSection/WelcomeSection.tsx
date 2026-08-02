import styles from "./WelcomeSection.module.css";

import { type FC, type ReactNode } from "react";

const WelcomeSection: FC<{ children: ReactNode }> = function ({ children }) {
  return (
    <div className={styles.welcomeSection}>
      <div className={styles.userProfileSmall}>
        <img
          className={styles.userNoProfileSvg}
          src="../../../public/assets/account_circle_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg#img"
          alt="user-pic"
        />
        <span className={styles.tooltipText}>Go to your profile page</span>

        <div className={styles.welcomeText}>{children}</div>
      </div>
    </div>
  );
};

export default WelcomeSection;
