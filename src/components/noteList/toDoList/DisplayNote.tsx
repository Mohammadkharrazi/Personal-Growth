import styles from "./DisplayNote.module.css";

import { useState, type FC } from "react";
import { calcRemainingDays, formatDate } from "../../../helpers/helpers";
import type { propsForDisplay } from "../../../@types/toDoList";

const DisplayNote: FC<propsForDisplay> = function ({ note, dispatch }) {
  const remainingDays = calcRemainingDays(note.date);
  const formattedDate = formatDate(note.date);

  const [noteChecked, setNoteChecked] = useState(false);

  return (
    <div
      className={`${styles.noteItem} ${
        remainingDays > 0 && remainingDays <= 3 && !noteChecked
          ? `${styles.attention}`
          : ""
      }`}
    >
      {remainingDays > 0 && remainingDays <= 3 && !noteChecked && (
        <span className={styles.attentionSign}>
          <span className={styles.tooltipText}>
            {remainingDays} days remaining
          </span>
        </span>
      )}

      <div className={styles.noteCheckbox}>
        <input
          onClick={() => {
            setNoteChecked(!noteChecked);
            dispatch({
              type: "noteChecked",
              payload: note.id,
              payloadNoteCheck: !noteChecked,
            });
          }}
          type="checkbox"
        />
      </div>
      <div className={styles.noteContent}>
        <p className={noteChecked ? styles.noteTextChecked : styles.noteText}>
          {note.note}
        </p>
        <p className={styles.noteDate}>{formattedDate}</p>
      </div>
      <button
        onClick={() => dispatch({ type: "deleteNote", payload: note.id })}
        className={styles.deleteBtn}
      >
        ✕
      </button>
    </div>
  );
};

export default DisplayNote;
