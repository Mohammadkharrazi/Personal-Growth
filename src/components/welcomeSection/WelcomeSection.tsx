import styles from "./WelcomeSection.module.css";

import { useEffect, useState, type FC, type ReactNode } from "react";
import { getFromLocalStorage, getUserIDFromURL } from "../../helpers/helpers";

const WelcomeSection: FC<{ children: ReactNode }> = function ({ children }) {
  const [profilePicPath, setProfilePicPath] = useState("");
  const userID = getUserIDFromURL();

  useEffect(() => {
    const users = getFromLocalStorage("users");
    const userInformation = users.filter((user) => user.id === userID);
    if (!userInformation[0]) return;

    setProfilePicPath(userInformation[0].profilePicPath);
  }, [userID]);

  return (
    <div className={styles.welcomeSection}>
      <div className={styles.userProfileSmall}>
        <img
          className={
            profilePicPath ? styles.userAvatarSmall : styles.userNoProfileSvg
          }
          src={
            profilePicPath
              ? profilePicPath
              : "../../../public/assets/account_circle_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg#img"
          }
          alt="user-pic"
        />

        <div className={styles.welcomeText}>{children}</div>
      </div>
    </div>
  );
};

export default WelcomeSection;
