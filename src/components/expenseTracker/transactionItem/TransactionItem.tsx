import { useContext, type FC } from "react";
import type { transactionItem } from "../../../@types/expense";
import styles from "./TransactionItem.module.css";
import { dateFormater, firstLetterCapitalizer } from "../../../helpers/helpers";
import { ExpenseContext } from "../../../context/ExpenseContext";

const TransactionItem: FC<transactionItem> = function ({ obj }) {
  const { handleDeleteTransactions } = useContext(ExpenseContext);

  return (
    <div key={obj.id} className={styles.transactionItem}>
      <div className={styles.transactionInfo}>
        {obj.category === "other" && obj.description ? (
          <div className={styles.transactionCategory}>
            {firstLetterCapitalizer(obj.description)}
          </div>
        ) : (
          <div className={styles.transactionCategory}>
            {firstLetterCapitalizer(obj.category)}
          </div>
        )}
        <div className={styles.transactionDate}>{dateFormater(obj.date)}</div>
      </div>
      {obj.category === "salary" ? (
        <div className={`${styles.transactionAmount} ${styles.income}`}>
          +${obj.amount}
        </div>
      ) : (
        <div className={styles.transactionAmount}>-${obj.amount}</div>
      )}
      <span
        onClick={() => handleDeleteTransactions(obj.id)}
        className={styles.deleteBtn}
      >
        ✕
      </span>
    </div>
  );
};

export default TransactionItem;
