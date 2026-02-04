import styles from "./SignUpPage.module.css";

import { NavLink, useNavigate } from "react-router";
import { useState } from "react";
import {
  signUpErrorHandling,
  getFromLocalStorage,
} from "../../helpers/helpers";
import AuthComponent from "../../components/loginAndSignup/AuthComponent";
import type { user } from "../../@types/auth";

function SignUpPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errCause, setErrCause] = useState("");
  const [passwordVisible, setPassVisible] = useState(false);

  const navigate = useNavigate();

  function handleSignUp(e: { preventDefault: () => void }) {
    e.preventDefault();

    const users: user[] = getFromLocalStorage("users");

    const errorCause = signUpErrorHandling(users, email, password);
    if (errorCause) {
      setErrCause(errorCause);
      return;
    }

    const id = crypto.randomUUID();
    const newUser: user = { email, password, id };

    const addNewUser: user[] = [...users, newUser];

    localStorage.setItem("users", JSON.stringify(addNewUser));

    navigate(`/Profile-Setup?user_id=${id}`);
  }

  return (
    <AuthComponent
      email={email}
      password={password}
      passwordVisible={passwordVisible}
      errCause={errCause}
      btnText="Sign Up"
      setEmail={setEmail}
      setPassword={setPassword}
      setPassVisible={setPassVisible}
      handleFunction={handleSignUp}
    >
      <p className={styles.formFooter}>
        Already have an account?{" "}
        <NavLink to={"/login"} className={styles.linkBtn}>
          Login
        </NavLink>
      </p>
    </AuthComponent>
  );
}

export default SignUpPage;
