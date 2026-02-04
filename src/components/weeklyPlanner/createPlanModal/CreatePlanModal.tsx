import styles from "./CreatePlanModal.module.css";

function CreatePlanModal() {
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
              <input
                type="text"
                className={styles.formInput}
                placeholder="e.g. Math"
              />
              <button type="button" className={styles.addTopicBtn}>
                + Add Another Topic
              </button>
            </div>
          </div>

          <div className={styles.timeInputs}>
            <div className={styles.formGroup}>
              <label htmlFor="fromTime" className={styles.formLabel}>
                How many hours you want to study per day?
              </label>
              <input type="text" id="fromTime" className={styles.formInput} />
            </div>
          </div>
          <div>
            <label>Which days you want to study?</label>
            <div className={styles.daysCheckboxContainer}>
              <label className={styles.daysCheckbox}>
                <input type="checkbox" />
                Every day
              </label>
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
                  <input type="checkbox" />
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
