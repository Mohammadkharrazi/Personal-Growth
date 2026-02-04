import styles from "./ExpenseForm.module.css";

import ErrorComponent from "../../ErrorComponent";
import { useContext, useReducer } from "react";
import { ExpenseContext } from "../../../context/ExpenseContext";
import type { action, information } from "../../../@types/expense";

// initial state for reducer
const initialState: information = {
  amount: "",
  category: "",
  date: "",
  description: "",
  errorMsg: "",
  errorCause: "",
};

function reducer(state: information, action: action): information {
  try {
    switch (action.type) {
      case "enterAmount":
        // if user write letters or zero in amount input, will face an error
        if (action.payload !== "" && !Number(action.payload)) {
          throw new Error("Amount have to be number bigger than zero", {
            cause: "amount",
          });
        }
        return {
          ...state,
          amount: action.payload,
          errorMsg: "",
          errorCause: "",
        };
      case "enterCategory":
        return {
          ...state,
          category: action.payload,
          errorMsg: "",
          errorCause: "",
        };
      case "enterDate":
        return { ...state, date: action.payload, errorCause: "", errorMsg: "" };
      case "enterDes":
        return { ...state, description: action.payload };

      case "amountError":
        return { ...state, errorCause: "amount", errorMsg: action.payload };
      case "dateError":
        return { ...state, errorCause: "date", errorMsg: action.payload };
      case "categoryError":
        return { ...state, errorCause: "category", errorMsg: action.payload };

      case "reset":
        return initialState;
      default:
        return state;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    return { ...state, errorMsg: err.message, errorCause: err.cause };
  }
}

function ExpenseForm() {
  const { setTotalExpnese, setTotalIncome, setTransactions } =
    useContext(ExpenseContext);

  const [
    { amount, category, date, description, errorMsg, errorCause },
    dispatch,
  ] = useReducer(reducer, initialState);

  function handleAddTransactions(e: { preventDefault: () => void }) {
    e.preventDefault();

    // error checking
    if (amount === "") {
      dispatch({ type: "amountError", payload: "Please enter a valid amount" });
      return;
    }
    if (category === "") {
      dispatch({ type: "categoryError", payload: "Please select a category" });
      return;
    }
    if (date === "") {
      dispatch({ type: "dateError", payload: "Please specify a date" });
      return;
    }

    const obj = {
      amount,
      category,
      date,
      description,
      id: Date.now().toString(),
    };

    if (category === "salary") {
      setTotalIncome((prev) => prev + +amount);
    } else {
      setTotalExpnese((prev) => prev + +amount);
    }

    setTransactions((items) => [obj, ...items]);
    dispatch({ type: "reset", payload: "" });
  }

  return (
    <form className={styles.expenseForm}>
      <div className={styles.formGroup}>
        <label htmlFor="amount" className={styles.formLabel}>
          Amount
        </label>
        <input
          type="text"
          id="amount"
          autoComplete="off"
          className={styles.formInput}
          placeholder="Enter amount"
          value={amount}
          onChange={(e) =>
            dispatch({ type: "enterAmount", payload: e.target.value })
          }
        />
        {errorCause === "amount" ? <ErrorComponent message={errorMsg} /> : ""}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="category" className={styles.formLabel}>
          Category
        </label>
        <select
          id="category"
          className={styles.formInput}
          value={category}
          onChange={(e) =>
            dispatch({ type: "enterCategory", payload: e.target.value })
          }
        >
          <option value="">Select category</option>
          <option value="food">Food</option>
          <option value="transport">Transport</option>
          <option value="entertainment">Entertainment</option>
          <option value="utilities">Utilities</option>
          <option value="salary">Salary</option>
          <option value="other">Other</option>
        </select>
        {errorCause === "category" ? <ErrorComponent message={errorMsg} /> : ""}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="date" className={styles.formLabel}>
          Date
        </label>
        <input
          type="date"
          id="date"
          className={styles.formInput}
          value={date}
          onChange={(e) =>
            dispatch({ type: "enterDate", payload: e.target.value })
          }
        />
        {errorCause === "date" ? <ErrorComponent message={errorMsg} /> : ""}
      </div>

      {category === "other" && (
        <div className={styles.formGroup}>
          <label htmlFor="description" className={styles.formLabel}>
            Description
          </label>
          <textarea
            id="description"
            className={`${styles.formInput} ${styles.textarea}`}
            placeholder="Enter description"
            value={description}
            onChange={(e) =>
              dispatch({ type: "enterDes", payload: e.target.value })
            }
          ></textarea>
        </div>
      )}

      <button
        onClick={handleAddTransactions}
        type="submit"
        className={styles.submitBtn}
      >
        Add Transaction
      </button>
    </form>
  );
}

export default ExpenseForm;
