import styles from "./HabitTracker.module.css";

import AddHabitModal from "./AddHabitModal";
import DisplayHabit from "./DisplayHabit";
import { useEffect, useReducer } from "react";
import type { action, information } from "../../../@types/habitTracker";
import { getFromLocalStorage } from "../../../helpers/helpers";

const initialState: information = {
  modal: "close",
  habit: "",
  errMsg: "",
  errCause: "",
  habitType: "",
  goodHabitsArr: getFromLocalStorage("goodHabits"),
  badHabitsArr: getFromLocalStorage("badHabits"),
};

function reducer(state: information, action: action): information {
  try {
    switch (action.type) {
      case "openModal":
        return { ...state, modal: action.payload };
      case "closeModal":
        return { ...state, modal: action.payload, habit: "", habitType: "" };

      case "enterHabit":
        if (Number(action.payload))
          throw new Error("Habits should only contains characters", {
            cause: "habit",
          });
        return { ...state, habit: action.payload, errCause: "", errMsg: "" };
      case "enterHabitType":
        return {
          ...state,
          habitType: action.payload,
          errCause: "",
          errMsg: "",
        };

      case "addGoodHabit":
        return {
          ...state,
          modal: "close",
          habit: "",
          habitType: "",
          errMsg: "",
          errCause: "",
          goodHabitsArr: [action.payloadData, ...state.goodHabitsArr],
        };
      case "addBadHabit":
        return {
          ...state,
          modal: "close",
          habit: "",
          habitType: "",
          errMsg: "",
          errCause: "",
          badHabitsArr: [action.payloadData, ...state.badHabitsArr],
        };

      case "deleteHabit":
        return {
          ...state,
          goodHabitsArr: state.goodHabitsArr.filter(
            (obj) => obj.id !== action.payload
          ),
          badHabitsArr: state.badHabitsArr.filter(
            (obj) => obj.id !== action.payload
          ),
        };

      case "habitError":
        return { ...state, errCause: "habit", errMsg: action.payload };

      case "habitTypeError":
        return { ...state, errCause: "habitType", errMsg: action.payload };

      default:
        return state;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    return { ...state, errMsg: err.message, errCause: err.cause };
  }
}

function HabitTracker() {
  const [
    { modal, habit, habitType, goodHabitsArr, badHabitsArr, errCause, errMsg },
    dispatch,
  ] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem("goodHabits", JSON.stringify(goodHabitsArr));
  }, [goodHabitsArr]);

  useEffect(() => {
    localStorage.setItem("badHabits", JSON.stringify(badHabitsArr));
  }, [badHabitsArr]);

  return (
    <div className={styles.noteListRight}>
      <div className={styles.sectionHeader}>
        <h3>Habit Tracker</h3>
        <button
          onClick={() => dispatch({ type: "openModal", payload: "open" })}
          className={styles.addBtn}
        >
          + Add Habit
        </button>
      </div>

      <div className={styles.habitsContainer}>
        {goodHabitsArr.length || badHabitsArr.length ? (
          <>
            {goodHabitsArr.length ? (
              <div className={styles.habitSection}>
                <h4>Good Habits</h4>
                {goodHabitsArr.map((habit) => (
                  <DisplayHabit
                    key={habit.id}
                    dispatch={dispatch}
                    habit={habit}
                  />
                ))}
              </div>
            ) : (
              ""
            )}
            {badHabitsArr.length ? (
              <div className={styles.habitSection}>
                <h4>Bad Habits</h4>
                {badHabitsArr.map((habit) => (
                  <DisplayHabit
                    key={habit.id}
                    dispatch={dispatch}
                    habit={habit}
                  />
                ))}
              </div>
            ) : (
              ""
            )}
          </>
        ) : (
          <p className={styles.habitPlaceHolder}>
            Try adding habits to your habit tracker{" "}
          </p>
        )}
      </div>

      {modal === "open" && (
        <AddHabitModal
          errMsg={errMsg}
          habit={habit}
          errCause={errCause}
          habitType={habitType}
          dispatch={dispatch}
        />
      )}
    </div>
  );
}

export default HabitTracker;
