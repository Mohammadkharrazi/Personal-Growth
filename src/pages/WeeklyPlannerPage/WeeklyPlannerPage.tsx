import styles from "./WeeklyPlannerPage.module.css";

import NavBar from "../../components/navBar/NavBar";
import AddPlanModal from "../../components/weeklyPlanner/AddPlanModal/AddPlanModal";
import DayCard from "../../components/weeklyPlanner/DayCard/DayCard";
import WelcomeSection from "../../components/welcomeSection/WelcomeSection";
import { useContext } from "react";

import { WeeklyPlannerContext } from "../../context/WeeklyPlannerContext";

function WeeklyPlannerPage() {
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
