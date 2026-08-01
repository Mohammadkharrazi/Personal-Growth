/* eslint-disable react-hooks/set-state-in-effect */
import styles from "./WelcomeSection.module.css";

import { useEffect, useState, type FC, type ReactNode } from "react";
import { getFromLocalStorage, getUserIDFromURL } from "../../helpers/helpers";
import { useNavigate } from "react-router";

const WelcomeSection: FC<{ children: ReactNode }> = function ({ children }) {
  const navigate = useNavigate();

  const [profilePicPath, setProfilePicPath] = useState("");
  const userID = getUserIDFromURL();

  useEffect(() => {
    const users = getFromLocalStorage("users");
    const userInformation = users.filter(
      (user: { id: string | null }) => user.id === userID,
    );
    if (!userInformation[0]) return;

    setProfilePicPath(userInformation[0].profilePicPath);
  }, [userID]);

  return (
    <div className={styles.welcomeSection}>
      <div className={styles.userProfileSmall}>
        <div
          onClick={() => navigate(`/ProfilePage?user_id=${userID}`)}
          className={styles.tooltip}
        >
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
          <span className={styles.tooltipText}>Go to your profile page</span>
        </div>

        <div className={styles.welcomeText}>{children}</div>
      </div>
    </div>
  );
};

export default WelcomeSection;
