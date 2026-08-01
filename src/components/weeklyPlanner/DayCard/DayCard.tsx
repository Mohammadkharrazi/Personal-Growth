import styles from "./DayCard.module.css";

import { useContext, type FC } from "react";
import type { props } from "../../../@types/weekly";
import { WeeklyPlannerContext } from "../../../context/WeeklyPlannerContext";
import { firstLetterCapitalizer } from "../../../helpers/helpers";

const DayCard: FC<props> = function ({ day }) {
  const { allPlans, dispatch } = useContext(WeeklyPlannerContext);

  // filtering plans to every specific day so i can render every plan for every day
  const planForEveryDay = allPlans.filter(
    (planObject) => planObject.day === day,
  );

  // function for change the display of the time from '14:20' to '02:20'
  function planHourDisplay(time: string) {
    const calcHour = time.split(":").at(0);
    const calcMinutes = time.split(":").at(1);
    const hour = calcHour as string;
    const minutes = calcMinutes as string;

    let displayHour: number;

    if (+hour > 12) {
      displayHour = +hour - 12;
      return `${displayHour}:${minutes} pm`;
    } else if (hour === "00") {
      displayHour = 12;
      return `${displayHour}:${minutes} am`;
    } else if (+hour === 12) {
      return `${hour}:${minutes} pm`;
    } else {
      return `${hour}:${minutes} am`;
    }
  }

  return (
    <div className={styles.dayCard}>
      {planForEveryDay.length ? (
        <>
          <div className={styles.addPlan}>
            <h3>{day}</h3>
            <div
              className={`${styles.addPlanIcon} ${styles.tooltip}`}
              onClick={() => dispatch({ type: "openModal", payload: day })}
            >
              <p>
                +<span className={styles.tooltipText}>Add Plan</span>
              </p>
            </div>
          </div>
          <div className={styles.plansContainer}>
            {planForEveryDay.map((planObject) => (
              <div key={planObject.id} className={styles.planItem}>
                <div>
                  <p className={styles.planTitle}>
                    {firstLetterCapitalizer(planObject.planTitle)}
                  </p>
                  {planObject.fromHour && planObject.toHour && (
                    <p className={styles.planTime}>
                      {planHourDisplay(planObject.fromHour)} to{" "}
                      {planHourDisplay(planObject.toHour)}
                    </p>
                  )}
                </div>
                <span
                  onClick={() =>
                    dispatch({ type: "deletePlan", payload: planObject.id })
                  }
                  className={styles.deleteBtn}
                >
                  ✕
                </span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className={styles.addPlan}>
            <h3>{day}</h3>
            <div
              className={`${styles.addPlanIcon} ${styles.tooltip}`}
              onClick={() => dispatch({ type: "openModal", payload: day })}
            >
              <p>
                +<span className={styles.tooltipText}>Add Plan</span>
              </p>
            </div>
          </div>
          <div className={styles.plansContainer}>
            <div className={styles.planItem}>
              <p className={styles.planTime}>No plan for today</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DayCard;
