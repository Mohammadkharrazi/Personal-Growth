import { useNavigate } from "react-router";
import styles from "./AuthComponent.module.css";
import ErrorComponent from "../ErrorComponent";
import type { FC } from "react";
import type { authProps } from "../../@types/auth";

const AuthComponent: FC<authProps> = function ({
  email,
  errCause,
  password,
  passwordVisible,
  btnText,
  setEmail,
  setPassword,
  setPassVisible,
  handleFunction,
  children,
}) {
  const Navigate = useNavigate();

  return (
    <div className={styles.signupPage}>
      <div className={styles.signupContainer}>
        <button onClick={() => Navigate(-1)} className={styles.backBtn}>
          ← Back
        </button>
        <div className={styles.signupFormWrapper}>
          <h1 className={styles.formTitle}>Create Account</h1>
          <p className={styles.formSubtitle}>
            Join us today and start your journey
          </p>

          <form className={styles.signupForm}>
            <div className={styles.formGroup}>
              <label htmlFor="signup-email" className={styles.formLabel}>
                Email
              </label>
              <input
                type="email"
                id="signup-email"
                className={styles.formInput}
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {errCause === "email empty" && (
                <ErrorComponent message="Email should not be empty" />
              )}
              {errCause === "not valid email" && (
                <ErrorComponent message="Email is not valid" />
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="signup-password" className={styles.formLabel}>
                Password
              </label>
              <input
                type={passwordVisible ? "text" : "password"}
                id="signup-password"
                className={styles.formInput}
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errCause === "password empty" && (
                <ErrorComponent message="Password should not be empty" />
              )}
              {errCause === "password contains only chars or numbers" && (
                <ErrorComponent message="Password should be the combination of characters and numbers" />
              )}
              {errCause === "user not found" && (
                <ErrorComponent message="No user found with these informations" />
              )}
              {errCause === "password taken" && (
                <ErrorComponent message="This password is already taken, Try another" />
              )}
              <img
                onClick={() => setPassVisible(!passwordVisible)}
                className={styles.visibilityIcon}
                src={`../../../public/assets/${
                  passwordVisible
                    ? "visibility_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
                    : "visibility_off_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg"
                }`}
                alt="visibility icon"
              />
            </div>

            <button
              onClick={(e) => handleFunction(e)}
              type="submit"
              className={styles.formSubmitBtn}
            >
              {btnText}
            </button>
          </form>

          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthComponent;
