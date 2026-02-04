import styles from "./WeeklyPlannerPage.module.css";

import NavBar from "../../components/navBar/NavBar";
import AddPlanModal from "../../components/weeklyPlanner/AddPlanModal/AddPlanModal";
import DayCard from "../../components/weeklyPlanner/DayCard/DayCard";
import WelcomeSection from "../../components/welcomeSection/WelcomeSection";
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router";
import { getUserIDFromURL } from "../../helpers/helpers";
import { WeeklyPlannerContext } from "../../context/WeeklyPlannerContext";

function WeeklyPlannerPage() {
  const navigate = useNavigate();

  const userID = getUserIDFromURL();

  useEffect(() => {
    if (!userID) navigate("/login");
  }, [userID, navigate]);

  const { status } = useContext(WeeklyPlannerContext);

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  return (
    <div className={styles.weeklyPlannerPage}>
      <NavBar
        userID={userID}
        firstLink="Expense-Tracker"
        secLink="Note-List"
        thirdLink="Articles"
      />

      <div className={styles.weeklyPlannerContent}>
        <WelcomeSection>
          <h2>Welcome to Weekly Planner</h2>
          <p>Plan your week and become disciplined</p>
        </WelcomeSection>

        <div className={styles.daysGrid}>
          {days.map((day) => (
            <DayCard key={day} day={day} />
          ))}
        </div>

        {status === "openModal" && <AddPlanModal />}
      </div>
    </div>
  );
}

export default WeeklyPlannerPage;
