import styles from "./TransactionList.module.css";

import TransactionItem from "../transactionItem/TransactionItem";
import { useContext } from "react";
import { ExpenseContext } from "../../../context/ExpenseContext";

function TransactionsList() {
  const { transactions } = useContext(ExpenseContext);

  return (
    <div className={styles.transactionsList}>
      <h3>Recent Transactions</h3>
      {transactions.length === 0 ? (
        <p className={styles.listPlaceHolder}>
          Your transactions will display here
        </p>
      ) : (
        transactions.map((obj) => <TransactionItem key={obj.id} obj={obj} />)
      )}
    </div>
  );
}

export default TransactionsList;
