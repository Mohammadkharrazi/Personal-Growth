import {
  createContext,
  useEffect,
  useState,
  type FC,
  type ReactNode,
} from "react";
import type { expenseContextTypes, transaction } from "../@types/expense";
import { getFromLocalStorage } from "../helpers/helpers";

const ExpenseContext = createContext<expenseContextTypes>(
  {} as expenseContextTypes,
);

const ExpenseProvider: FC<{ children: ReactNode }> = function ({ children }) {
  // transactions will be displayed by this array and also this array will be persist in local storage
  const [transactions, setTransactions] = useState<transaction[]>(
    getFromLocalStorage("transactions"),
  );

  // calculating total income and expenses with transaction array
  const [totalIncome, setTotalIncome] = useState<number>(
    transactions
      .filter((obj) => obj.category === "salary")
      .reduce((acc, obj) => acc + Number(obj.amount), 0),
  );
  const [totalExpense, setTotalExpnese] = useState<number>(
    transactions
      .filter((obj) => obj.category !== "salary")
      .reduce((acc, obj) => acc + Number(obj.amount), 0),
  );
  const totalBalance = totalIncome - totalExpense;

  function handleDeleteTransactions(id: string | undefined) {
    const deletedItem = transactions.find((obj) => obj.id === id);
    if (!deletedItem) return;

    if (deletedItem?.category === "salary") {
      setTotalIncome((prev) => prev - +deletedItem.amount);
    } else {
      setTotalExpnese((prev) => prev - +deletedItem.amount);
    }

    setTransactions((items) => items.filter((item) => item.id !== id));
  }

  // setting transactions in local storage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <ExpenseContext.Provider
      value={{
        totalBalance,
        totalExpense,
        totalIncome,
        setTotalExpnese,
        setTotalIncome,
        setTransactions,
        handleDeleteTransactions,
        transactions,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export { ExpenseProvider, ExpenseContext };
