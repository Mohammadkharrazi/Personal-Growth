import { useContext } from "react";
import styles from "./AddPlanModal.module.css";
import ErrorComponent from "../../ErrorComponent";
import { WeeklyPlannerContext } from "../../../context/WeeklyPlannerContext";

function AddPlanModal() {
  const {
    planTitle,
    fromHour,
    toHour,
    day,
    errorCause,
    errorMsg,
    activateTime,
    dispatch,
  } = useContext(WeeklyPlannerContext);

  function handleAddPlan(e: { preventDefault: () => void }) {
    e.preventDefault();

    // error checking
    if (planTitle === "") {
      dispatch({
        type: "planTitleError",
        payload: "Plan Title should not be empty",
      });
      return;
    }
    if (activateTime && fromHour === "") {
      dispatch({
        type: "fromHourError",
        payload: "From hour should not be empty",
      });
      return;
    }
    if (activateTime && toHour === "") {
      dispatch({
        type: "toHourError",
        payload: "To hour should not be empty",
      });
      return;
    }

    const id = Date.now().toString();

    dispatch({
      type: "addPlan",
      payload: "",
      planDataPayload: { day, planTitle, fromHour, toHour, id },
    });
  }

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          <h2>Add Plan for {day}</h2>
          <button
            onClick={() => dispatch({ type: "cancelModal", payload: "" })}
            className={styles.closeBtn}
          >
            ✕
          </button>
        </div>

        <form className={styles.planForm}>
          <div className={styles.formGroup}>
            <label htmlFor="planTitle" className={styles.formLabel}>
              Plan Title
            </label>
            <input
              type="text"
              id="planTitle"
              className={styles.formInput}
              placeholder="Enter plan title"
              value={planTitle}
              onChange={(e) =>
                dispatch({ type: "enterPlanTitle", payload: e.target.value })
              }
            />
            {errorCause === "planTitle" && (
              <ErrorComponent message={errorMsg} />
            )}
          </div>

          <div className={styles.timeInputs}>
            <div className={styles.activateTime}>
              <input
                onChange={() =>
                  dispatch({ type: "changeActivateTime", payload: "" })
                }
                type="checkbox"
                id="activateTime"
              />
              <label htmlFor="activateTime">Add Time</label>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="fromTime" className={styles.formLabel}>
                From
              </label>
              <input
                type="time"
                id="fromTime"
                disabled={!activateTime}
                className={styles.formInput}
                value={fromHour}
                onChange={(e) =>
                  dispatch({ type: "enterFromHour", payload: e.target.value })
                }
              />
              {errorCause === "fromHour" && (
                <ErrorComponent message={errorMsg} />
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="toTime" className={styles.formLabel}>
                To
              </label>
              <input
                type="time"
                id="toTime"
                disabled={!activateTime}
                className={styles.formInput}
                value={toHour}
                onChange={(e) =>
                  dispatch({ type: "enterToHour", payload: e.target.value })
                }
              />
              {errorCause === "toHour" && <ErrorComponent message={errorMsg} />}
            </div>
          </div>

          <div className={styles.modalButtons}>
            <button
              onClick={() => dispatch({ type: "cancelModal", payload: "" })}
              type="button"
              className={styles.cancelBtn}
            >
              Cancel
            </button>
            <button
              onClick={(e) => handleAddPlan(e)}
              type="submit"
              className={styles.submitBtn}
            >
              Add Plan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddPlanModal;
