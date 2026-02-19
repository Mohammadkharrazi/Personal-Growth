import styles from "./ProfileSetupPage.module.css";

import ErrorComponent from "../../components/ErrorComponent";
import { useContext, useEffect } from "react";
import { ProfileContext } from "../../context/ProfileContext";
import { useNavigate } from "react-router";
import { getFromLocalStorage, getUserIDFromURL } from "../../helpers/helpers";
import type { user } from "../../@types/articles";

function ProfileSetupPage() {
  const userID = getUserIDFromURL();
  const navigate = useNavigate();

  useEffect(() => {
    if (!userID) navigate("/login");
  }, [userID, navigate]);

  const {
    profilePicPath,
    firstName,
    lastName,
    interests,
    errCause,
    errMsg,
    features,
    dispatch,
    addInterestInput,
    deleteInterestInput,
    updateInterest,
    handleAddPic,
  } = useContext(ProfileContext);

  const handleRemoveProfile = () => {
    dispatch({ type: "removePic", payload: "" });

    const input = document.getElementById("profile-pic") as HTMLInputElement;
    if (input) input.value = "";
  };

  function handleSubmitUser(e: { preventDefault: () => void }) {
    e.preventDefault();

    // error checking
    if (!firstName) {
      dispatch({
        type: "firstNameError",
        payload: "First name should not be empty",
      });
      return;
    }
    if (!lastName) {
      dispatch({
        type: "lastNameError",
        payload: "Last name should not be empty",
      });
      return;
    }
    if (features.length === 0) {
      dispatch({
        type: "featuresError",
        payload: "You should at least select one of the features of the app",
      });
      return;
    }

    const users: user[] = getFromLocalStorage("users");

    // update user information based on user's input
    const newUsers = users.map((obj) =>
      obj.id === userID
        ? { ...obj, profilePicPath, firstName, lastName, interests, features }
        : obj
    );

    localStorage.setItem("users", JSON.stringify(newUsers));
    navigate(`/ProfilePage?user_id=${userID}`);
  }

  return (
    <div className={styles.profileSetupPage}>
      <div className={styles.profileSetupContainer}>
        <button onClick={() => navigate(-1)} className={styles.backBtn}>
          ← Back
        </button>
        <div className={styles.profileSetupWrapper}>
          <h1 className={styles.formTitle}>Complete Your Profile</h1>
          <p className={styles.formSubtitle}>Tell us about yourself</p>

          <form className={styles.profileForm}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Profile Picture</label>
              <div className={styles.uploadArea}>
                {profilePicPath ? (
                  <>
                    <img className={styles.profilePic} src={profilePicPath} />
                    <span
                      onClick={handleRemoveProfile}
                      className={styles.removePicBtn}
                    >
                      X
                    </span>
                  </>
                ) : (
                  <>
                    <div className={styles.uploadIcon}>📸</div>
                    <input
                      type="file"
                      id="profile-pic"
                      className={styles.fileInput}
                      onChange={handleAddPic}
                      accept="image/*"
                    />
                  </>
                )}
              </div>
              {errCause === "profilePic" && <ErrorComponent message={errMsg} />}
            </div>

            <div className={styles.twoColumn}>
              <div className={styles.formGroup}>
                <label htmlFor="firstName" className={styles.formLabel}>
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  className={styles.formInput}
                  placeholder="Enter your first name"
                  value={firstName}
                  onChange={(e) =>
                    dispatch({
                      type: "enterFirstName",
                      payload: e.target.value,
                    })
                  }
                />
                {errCause === "firstName" && (
                  <ErrorComponent message={errMsg} />
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="lastName" className={styles.formLabel}>
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  className={styles.formInput}
                  placeholder="Enter your last name"
                  value={lastName}
                  onChange={(e) =>
                    dispatch({
                      type: "enterLastName",
                      payload: e.target.value,
                    })
                  }
                />
                {errCause === "lastName" && <ErrorComponent message={errMsg} />}
              </div>
            </div>
            <div className={styles.formInterests}>
              <label className={styles.formInterestsLabel}>Interests</label>
              {interests.map((interest, index) => (
                <div
                  key={interest.id}
                  style={{ display: "flex", position: "relative" }}
                >
                  <input
                    type="text"
                    className={styles.formInput}
                    placeholder="Enter an interest"
                    value={interest.value}
                    onChange={(e) =>
                      updateInterest(interest.id, e.target.value)
                    }
                  />
                  {index > 0 && (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        deleteInterestInput(interest.id);
                      }}
                      className={styles.inputDeleteBtn}
                    >
                      X
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addInterestInput}
                type="button"
                className={styles.addInterestBtn}
              >
                + Add Another Interest
              </button>
            </div>

            {/* <div className={styles.formGroup}>
              <label className={styles.formLabel}>Select Features</label>
              <div className={styles.checkboxGroup}>
                <div className={styles.checkboxItem}>
                  <input
                    type="checkbox"
                    id="expense"
                    className={styles.formCheckbox}
                    defaultChecked
                    value="Expense-Tracker"
                    onChange={(e) =>
                      dispatch({
                        type: "enterFeatures",
                        payload: e.target.value,
                        checkedPayload: e.target.checked,
                      })
                    }
                  />
                  <label htmlFor="expense" className={styles.checkboxLabel}>
                    Expense Tracker
                  </label>
                </div>
                <div className={styles.checkboxItem}>
                  <input
                    type="checkbox"
                    id="note"
                    defaultChecked
                    className={styles.formCheckbox}
                    value="Note-List"
                    onChange={(e) =>
                      dispatch({
                        type: "enterFeatures",
                        payload: e.target.value,
                        checkedPayload: e.target.checked,
                      })
                    }
                  />
                  <label htmlFor="note" className={styles.checkboxLabel}>
                    Note List (To Do List and Habit Tracker)
                  </label>
                </div>
                <div className={styles.checkboxItem}>
                  <input
                    type="checkbox"
                    id="Weekly-Planner"
                    defaultChecked
                    className={styles.formCheckbox}
                    value="planner"
                    onChange={(e) =>
                      dispatch({
                        type: "enterFeatures",
                        payload: e.target.value,
                        checkedPayload: e.target.checked,
                      })
                    }
                  />
                  <label htmlFor="planner" className={styles.checkboxLabel}>
                    Weekly Planner
                  </label>
                </div>
                <div className={styles.checkboxItem}>
                  <input
                    type="checkbox"
                    id="articles"
                    className={styles.formCheckbox}
                    defaultChecked
                    value="Articles"
                    onChange={(e) =>
                      dispatch({
                        type: "enterFeatures",
                        payload: e.target.value,
                        checkedPayload: e.target.checked,
                      })
                    }
                  />
                  <label htmlFor="articles" className={styles.checkboxLabel}>
                    Articles
                  </label>
                </div>
              </div>
              {errCause === "features" && <ErrorComponent message={errMsg} />}
            </div> */}

            <button
              onClick={handleSubmitUser}
              type="submit"
              className={styles.formSubmitBtn}
            >
              Continue
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ProfileSetupPage;
