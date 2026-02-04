import styles from "./NoteListPage.module.css";

import NavBar from "../../components/navBar/NavBar";
import HabitTracker from "../../components/noteList/habitTracker/HabitTracker";
import ToDoList from "../../components/noteList/toDoList/ToDoList";
import WelcomeSection from "../../components/welcomeSection/WelcomeSection";
import { useNavigate } from "react-router";
import { getUserIDFromURL } from "../../helpers/helpers";
import { useEffect } from "react";

function NoteListPage() {
  const navigate = useNavigate();

  const userID = getUserIDFromURL();

  useEffect(() => {
    if (!userID) navigate("/login");
  }, [userID, navigate]);

  return (
    <div className={styles.noteListPage}>
      <NavBar
        userID={userID}
        firstLink="Expense-Tracker"
        secLink="Weekly-Planner"
        thirdLink="Articles"
      />

      <div className={styles.noteListContent}>
        <WelcomeSection>
          <h2>Welcome to Note List</h2>
          <p>Here you can track your habits and write notes</p>
        </WelcomeSection>

        <div className={styles.noteListMain}>
          <ToDoList />

          <HabitTracker />
        </div>
      </div>
    </div>
  );
}

export default NoteListPage;
