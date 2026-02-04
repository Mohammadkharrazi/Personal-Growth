import { useContext } from "react";
import styles from "./StatsSection.module.css";
import { ExpenseContext } from "../../../context/ExpenseContext";

function StatsSection() {
  const { totalBalance, totalExpense, totalIncome } =
    useContext(ExpenseContext);

  return (
    <div className={styles.statsSection}>
      <div className={`${styles.statCard} ${styles.income}`}>
        <div className={styles.statLabel}>Total Income</div>
        <div className={styles.statValue}>${totalIncome}</div>
      </div>
      <div className={`${styles.statCard} ${styles.expense}`}>
        <div className={styles.statLabel}>Total Expense</div>
        <div className={styles.statValue}>${totalExpense}</div>
      </div>
      <div className={`${styles.statCard} ${styles.balance}`}>
        <div className={styles.statLabel}>Total Balance</div>
        <div className={styles.statValue}>${totalBalance}</div>
      </div>
    </div>
  );
}

export default StatsSection;
