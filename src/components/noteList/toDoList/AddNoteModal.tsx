import styles from "./AddNoteModal.module.css";

import ErrorComponent from "../../ErrorComponent";
import type { FC } from "react";
import type { noteData, props } from "../../../@types/toDoList";
import { firstLetterCapitalizer } from "../../../helpers/helpers";

const AddNoteModal: FC<props> = function ({
  note,
  date,
  errCause,
  errMsg,
  addDate,
  dispatch,
}) {
  function handleAddNote(e: { preventDefault: () => void }) {
    e.preventDefault();

    if (note === "") {
      dispatch({ type: "noteError", payload: "Note should not be empty" });
      return;
    }

    const id = Date.now().toString();
    const capitalizedNote = firstLetterCapitalizer(note);

    const newNote: noteData = {
      note: capitalizedNote,
      date: date,
      id,
    };

    dispatch({ type: "addNote", payload: "", payloadNoteData: newNote });
  }

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2>Add Note</h2>
          <button
            onClick={() => dispatch({ type: "closeModal", payload: "close" })}
            className={styles.closeBtn}
          >
            ✕
          </button>
        </div>

        <form className={styles.noteForm}>
          <div className={styles.formGroup}>
            <label htmlFor="note-input" className={styles.formLabel}>
              Note
            </label>
            <textarea
              id="note-input"
              className={`${styles.formInput} ${styles.textarea}`}
              placeholder="Enter your note"
              value={note}
              onChange={(e) =>
                dispatch({ type: "enterNote", payload: e.target.value })
              }
            ></textarea>
            {errCause === "note" && <ErrorComponent message={errMsg} />}
          </div>

          <div className={styles.formGroup}>
            <div className={styles.addDateCheckbox}>
              <input
                id="addDate"
                type="checkbox"
                onChange={() => dispatch({ type: "addDate", payload: "" })}
              />
              <label className={styles.formLabel} htmlFor="addDate">
                Add Date
              </label>
            </div>
            <label htmlFor="note-date" className={styles.formLabel}>
              Date
            </label>
            <input
              type="date"
              id="note-date"
              disabled={!addDate}
              className={styles.formInput}
              value={date}
              onChange={(e) =>
                dispatch({ type: "enterDate", payload: e.target.value })
              }
            />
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
              onClick={handleAddNote}
              type="submit"
              className={styles.submitBtn}
            >
              Add Note
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddNoteModal;
