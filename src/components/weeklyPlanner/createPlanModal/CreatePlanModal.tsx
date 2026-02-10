import styles from "./CreatePlanModal.module.css";

import { useReducer } from "react";
import type { action, planGeneratorInitial } from "../../../@types/weekly";
import planGenerator from "./planGenerator";
// import planGenerator from "./planGenerator";

const initialState: planGeneratorInitial = {
  topics: [
    { topic: "", id: Date.now().toString(), priority: 0, numberOfHours: 0 },
  ],
  studyPerDay: "",
  daysToStudy: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ],
};

function reducer(
  state: planGeneratorInitial,
  action: action
): planGeneratorInitial {
  switch (action.type) {
    case "enterStudyPerDay":
      return { ...state, studyPerDay: action.payload };
    case "addTopic":
      return {
        ...state,
        topics: [
          ...state.topics,
          {
            topic: "",
            id: Date.now().toString(),
            priority: 0,
            numberOfHours: 0,
          },
        ],
      };
    case "updateTopic":
      return {
        ...state,
        topics: state.topics.map((obj) =>
          obj.id === action.payload
            ? { ...obj, topic: action.topicPayload }
            : obj
        ),
      };
    case "deleteTopicInput":
      return {
        ...state,
        topics: state.topics.filter((obj) => obj.id !== action.payload),
      };
    // case "everyDayCheckBox":
    //   return {
    //     ...state,
    //     daysToStudy: action.checkedPayload ? initialState.daysToStudy : [],
    //   };
    case "selectDays":
      return {
        ...state,
        daysToStudy: action.checkedPayload
          ? [...state.daysToStudy, action.payload]
          : state.daysToStudy.filter((day) => day !== action.payload),
      };
    default:
      return state;
  }
}

function CreatePlanModal() {
  const [{ topics, studyPerDay }, dispatch] = useReducer(reducer, initialState);

  planGenerator(
    [
      { topic: "math", id: "72385", priority: 0, numberOfHours: 0 },
      { topic: "code", id: "72385", priority: 0, numberOfHours: 0 },
      { topic: "sport", id: "72385", priority: 0, numberOfHours: 0 },
      { topic: "data", id: "72385", priority: 0, numberOfHours: 0 },
      { topic: "frontend", id: "72385", priority: 0, numberOfHours: 0 },
    ],
    25
  );

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          <h2>Create Your Study Plan</h2>
          <button className={styles.closeBtn}>✕</button>
        </div>

        <form className={styles.planForm}>
          <div className={styles.formGroup}>
            <label htmlFor="planTitle" className={styles.formLabel}>
              Write the topics you want to plan for:
            </label>
            <div className={styles.inputContainer}>
              {topics.map((obj, index) => (
                <div
                  key={obj.id}
                  style={{ display: "flex", position: "relative" }}
                >
                  <input
                    value={obj.topic}
                    onChange={(e) =>
                      dispatch({
                        type: "updateTopic",
                        payload: obj.id,
                        topicPayload: e.target.value,
                      })
                    }
                    type="text"
                    className={styles.formInput}
                    placeholder="e.g. Math"
                  />
                  {index > 0 && (
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        dispatch({ type: "deleteTopicInput", payload: obj.id });
                      }}
                      className={styles.inputDeleteBtn}
                    >
                      X
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => dispatch({ type: "addTopic", payload: "" })}
                type="button"
                className={styles.addTopicBtn}
              >
                + Add Another Topic
              </button>
            </div>
          </div>

          <div className={styles.timeInputs}>
            <div className={styles.formGroup}>
              <label htmlFor="fromTime" className={styles.formLabel}>
                How many hours you want to study per day?
              </label>
              <input
                value={studyPerDay}
                onChange={(e) =>
                  dispatch({
                    type: "enterStudyPerDay",
                    payload: e.target.value,
                  })
                }
                type="text"
                id="fromTime"
                className={styles.formInput}
              />
            </div>
          </div>
          <div>
            <label>Which days you want to study?</label>
            <div className={styles.daysCheckboxContainer}>
              {/* <label className={styles.daysCheckbox}>
                <input
                  onChange={(e) =>
                    dispatch({
                      type: "everyDayCheckBox",
                      payload: "",
                      checkedPayload: e.target.checked,
                    })
                  }
                  value="everyDay"
                  defaultChecked
                  type="checkbox"
                />
                Every day
              </label> */}
              {[
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ].map((day) => (
                <label className={styles.daysCheckbox} key={day}>
                  <input
                    onChange={(e) =>
                      dispatch({
                        type: "selectDays",
                        payload: e.target.value,
                        checkedPayload: e.target.checked,
                      })
                    }
                    defaultChecked
                    value={day}
                    type="checkbox"
                  />
                  {day}
                </label>
              ))}
            </div>
          </div>
          <div className={styles.modalButtons}>
            <button className={styles.submitBtn}>Create plan</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreatePlanModal;
