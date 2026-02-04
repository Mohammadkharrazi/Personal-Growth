import { NavLink, useNavigate } from "react-router";
import styles from "./LoginPage.module.css";
import { useState } from "react";
import AuthComponent from "../../components/loginAndSignup/AuthComponent";
import { getFromLocalStorage, loginErrorHandling } from "../../helpers/helpers";
import type { user } from "../../@types/auth";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errCause, setErrCause] = useState("");
  const [passwordVisible, setPassVisible] = useState(false);

  const navigate = useNavigate();

  function handleLogin(e: { preventDefault: () => void }) {
    e.preventDefault();

    const users: user[] = getFromLocalStorage("users");

    const errorCause = loginErrorHandling(users, email, password);

    if (errorCause) {
      setErrCause(errorCause);
      return;
    }

    const user: user[] = users.filter(
      (obj) => obj.email === email && obj.password === password
    );

    navigate(`/Note-List?user_id=${user[0].id}`);
  }

  return (
    <AuthComponent
      email={email}
      password={password}
      passwordVisible={passwordVisible}
      errCause={errCause}
      btnText="Login"
      setEmail={setEmail}
      setPassword={setPassword}
      setPassVisible={setPassVisible}
      handleFunction={handleLogin}
    >
      <p className={styles.formFooter}>
        Don't have an account?{" "}
        <NavLink to={"/signup"} className={styles.linkBtn}>
          Sign up
        </NavLink>
      </p>
    </AuthComponent>
  );
}
export default LoginPage;
