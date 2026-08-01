import styles from "./ToDoList.module.css";

import AddNoteModal from "./AddNoteModal";
import DisplayNote from "./DisplayNote";
import { useEffect, useReducer } from "react";
import type { action, information } from "../../../@types/toDoList";
import { getFromLocalStorage } from "../../../helpers/helpers";

// initial state for reducer
const initialState: information = {
  modal: "close",
  note: "",
  date: "",
  errMsg: "",
  errCause: "",
  addDate: false,
  notesArr: getFromLocalStorage("notes"),
};

// reducer function
function reducer(state: information, action: action): information {
  try {
    switch (action.type) {
      case "openModal":
        return { ...state, modal: action.payload };
      case "closeModal":
        return {
          ...state,
          modal: action.payload,
          note: "",
          date: "",
          errCause: "",
          errMsg: "",
          addDate: false,
        };
      case "enterNote":
        // if Note starts with numbers user will get this error
        if (Number(action.payload))
          throw new Error("Notes can not contain numbers", { cause: "note" });
        return { ...state, note: action.payload, errCause: "", errMsg: "" };
      case "enterDate":
        return { ...state, date: action.payload };

      case "addDate":
        return { ...state, addDate: !state.addDate };

      case "noteError":
        return { ...state, errCause: "note", errMsg: action.payload };

      case "deleteNote":
        return {
          ...state,
          notesArr: state.notesArr.filter((obj) => obj.id !== action.payload),
        };

      case "noteChecked": {
        const checkedNote = state.notesArr.find(
          (obj) => obj.id === action.payload,
        );
        if (!checkedNote) return state;

        const newNotesArr = state.notesArr.filter(
          (obj) => obj.id !== action.payload,
        );
        if (action.payloadNoteCheck) {
          return { ...state, notesArr: [...newNotesArr, checkedNote] };
        } else {
          return { ...state, notesArr: [checkedNote, ...newNotesArr] };
        }
      }

      case "addNote":
        return {
          ...state,
          notesArr: [action.payloadNoteData, ...state.notesArr],
          note: "",
          date: "",
          errCause: "",
          errMsg: "",
          addDate: false,
          modal: "close",
        };
      default:
        return state;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    return { ...state, errCause: err.cause, errMsg: err.message };
  }
}

function ToDoList() {
  const [{ modal, addDate, note, date, errCause, errMsg, notesArr }, dispatch] =
    useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notesArr));
  }, [notesArr]);

  return (
    <div className={styles.noteListLeft}>
      <div className={styles.sectionHeader}>
        <h3>To Do List</h3>
        <button
          onClick={() => dispatch({ type: "openModal", payload: "open" })}
          className={styles.addBtn}
        >
          + Add Note
        </button>
      </div>

      <div className={styles.notesContainer}>
        {notesArr.length ? (
          notesArr.map((note) => (
            <DisplayNote key={note.id} note={note} dispatch={dispatch} />
          ))
        ) : (
          <p className={styles.notePlaceHolder}>
            Try adding notes to your to do list
          </p>
        )}
      </div>

      {modal === "open" && (
        <AddNoteModal
          errCause={errCause}
          errMsg={errMsg}
          note={note}
          date={date}
          addDate={addDate}
          dispatch={dispatch}
        />
      )}
    </div>
  );
}

export default ToDoList;
