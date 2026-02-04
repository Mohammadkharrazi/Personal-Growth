import styles from "./DisplayHabit.module.css";

import type { FC } from "react";
import type { propsForDisplay } from "../../../@types/habitTracker";
import {
  firstLetterCapitalizer,
  habitDaysPast,
} from "../../../helpers/helpers";

const DisplayHabit: FC<propsForDisplay> = function ({ habit, dispatch }) {
  const daysPast = habitDaysPast(habit.date);

  return (
    <div key={habit.id}>
      <div
        className={`${styles.habitItem} ${
          habit.habitType === "good" ? styles.goodHabit : styles.badHabit
        }`}
      >
        <span className={styles.habitIcon}>
          {habit.habitType === "good" ? "✓" : "✗"}
        </span>
        <span className={styles.habitName}>
          {firstLetterCapitalizer(habit.habit)}
        </span>
        <span className={styles.habitStreak}>
          {daysPast === 0 ? "Today" : `${daysPast} days past`}{" "}
        </span>
        <button
          onClick={() => dispatch({ type: "deleteHabit", payload: habit.id })}
          className={styles.deleteBtn}
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default DisplayHabit;
