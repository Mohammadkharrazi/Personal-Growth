import styles from "./ProfilePage.module.css";

import { useNavigate } from "react-router";
import {
  firstLetterCapitalizer,
  getUserIDFromURL,
} from "../../helpers/helpers";
import { useEffect, useState } from "react";
import { getFromLocalStorage } from "../../helpers/helpers";
import type { user } from "../../@types/articles";
import NavBar from "../../components/navBar/NavBar";

function ProfilePage() {
  const navigate = useNavigate();

  const userID = getUserIDFromURL();

  useEffect(() => {
    if (!userID) navigate("/login");
  }, [userID, navigate]);

  const [user, setUser] = useState<user>();
  const capitalizedFirstName = user
    ? firstLetterCapitalizer(user.firstName)
    : "";
  const capitalizedLastName = user ? firstLetterCapitalizer(user.lastName) : "";

  useEffect(() => {
    const users: user[] = getFromLocalStorage("users");

    const user: user = users.filter((obj) => obj.id === userID)[0];

    setUser(user);
  }, [userID]);

  // { firstName, lastName, interests, email, profilePicPath }

  return (
    <>
      <NavBar
        userID={userID}
        firstLink="Note-List"
        secLink="Expense-Tracker"
        thirdLink="Weekly-Planner"
        fourthLink="Articles"
      />
      <div className={styles.profilePage}>
        <div className={styles.profileConatiner}>
          <div className={styles.topSection}>
            <img
              className={styles.profilePic}
              src={
                user?.profilePicPath
                  ? user.profilePicPath
                  : "../../../public/assets/account_circle_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg#img"
              }
              alt=""
            />
            <div className={styles.imageDescription}>
              <p>{capitalizedFirstName}</p>
              <p>{user?.email}</p>
            </div>
          </div>
          <hr style={{ color: "#ebebeb47" }} />
          <div className={styles.bottomSection}>
            <div className={styles.displayFlex}>
              <p>First name</p>
              <p>{capitalizedFirstName}</p>
            </div>
            <div className={styles.displayFlex}>
              <p>Last name</p>
              <p>{capitalizedLastName}</p>
            </div>
            <div className={styles.displayFlex}>
              <p>Email</p>
              <p>{user?.email}</p>
            </div>
            <div className={styles.displayFlex}>
              <p>Interests</p>
              <p>{user?.interests.map((obj) => obj.value).join(", ")}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProfilePage;
