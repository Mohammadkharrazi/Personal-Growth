import type { FC } from "react";
import styles from "./AddHabitModal.module.css";
import type { props } from "../../../@types/habitTracker";
import { formatDate } from "../../../helpers/helpers";
import ErrorComponent from "../../ErrorComponent";

const AddHabitModal: FC<props> = function ({
  habit,
  habitType,
  errCause,
  errMsg,
  dispatch,
}) {
  function handleAddHabit(e: { preventDefault: () => void }) {
    e.preventDefault();

    // error checking
    if (habit === "") {
      dispatch({ type: "habitError", payload: "Habit should not be empty" });
      return;
    }
    if (habitType === "") {
      dispatch({
        type: "habitTypeError",
        payload: "You should select a habit type",
      });
      return;
    }

    const id = Date.now().toString();
    const today = new Date().toString();
    const date = formatDate(today);
    const newHabit = { habit, habitType, id, date };

    if (habitType === "good") {
      dispatch({ type: "addGoodHabit", payload: "", payloadData: newHabit });
      return;
    } else {
      dispatch({ type: "addBadHabit", payload: "", payloadData: newHabit });
    }
  }

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>Add Habit</h2>
          <button
            onClick={() => dispatch({ type: "closeModal", payload: "close" })}
            className={styles.closeBtn}
          >
            ✕
          </button>
        </div>

        <form className={styles.habitForm}>
          <div className={styles.formGroup}>
            <label htmlFor="habit-input" className={styles.formLabel}>
              Habit
            </label>
            <input
              value={habit}
              onChange={(e) =>
                dispatch({ type: "enterHabit", payload: e.target.value })
              }
              type="text"
              id="habit-input"
              className={styles.formInput}
              placeholder="Enter habit name"
            />
            {errCause === "habit" && <ErrorComponent message={errMsg} />}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Habit Type</label>
            <div className={styles.radioGroup}>
              <div className={styles.radioItem}>
                <input
                  onChange={(e) =>
                    dispatch({
                      type: "enterHabitType",
                      payload: e.target.value,
                    })
                  }
                  type="radio"
                  id="good-habit"
                  name="habitType"
                  value="good"
                />
                <label htmlFor="good-habit" className={styles.radioLabel}>
                  Good Habit
                </label>
              </div>
              <div className={styles.radioItem}>
                <input
                  onChange={(e) =>
                    dispatch({
                      type: "enterHabitType",
                      payload: e.target.value,
                    })
                  }
                  type="radio"
                  id="bad-habit"
                  name="habitType"
                  value="bad"
                />
                <label htmlFor="bad-habit" className={styles.radioLabel}>
                  Bad Habit
                </label>
              </div>
            </div>
            {errCause === "habitType" && <ErrorComponent message={errMsg} />}
          </div>

          <div className={styles.modalButtons}>
            <button
              onClick={() => dispatch({ type: "closeModal", payload: "close" })}
              type="button"
              className={styles.cancelBtn}
            >
              Cancel
            </button>
            <button
              onClick={handleAddHabit}
              type="submit"
              className={styles.submitBtn}
            >
              Add Habit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddHabitModal;
