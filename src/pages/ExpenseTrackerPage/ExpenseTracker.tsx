import styles from "./ExpenseTracker.module.css";

import NavBar from "../../components/navBar/NavBar";
import WelcomeSection from "../../components/welcomeSection/WelcomeSection";
import ChartComponent from "../../components/expenseTracker/chartComponent/ChartComponent";
import StatsSection from "../../components/expenseTracker/statsSection/StatsSection";
import ExpenseForm from "../../components/expenseTracker/expenseForm/ExpenseForm";
import TransactionsList from "../../components/expenseTracker/transactionList/TransactionsList";
import { useNavigate } from "react-router";
import { getUserIDFromURL } from "../../helpers/helpers";
import { useEffect } from "react";

function ExpenseTrackerPage() {
  const navigate = useNavigate();

  const userID = getUserIDFromURL();

  useEffect(() => {
    if (!userID) navigate("/login");
  }, [userID, navigate]);

  return (
    <div className={styles.expenseTrackerPage}>
      <NavBar
        userID={userID}
        firstLink="Weekly-Planner"
        secLink="Note-List"
        thirdLink="Articles"
      />

      <div className={styles.expenseTrackerContent}>
        <WelcomeSection>
          <>
            <h2>Welcome to Expense Tracker</h2>
            <p>Here you can manage your income and expenses</p>
          </>
        </WelcomeSection>

        <StatsSection />

        <div className={styles.expenseMain}>
          <div className={styles.expenseLeft}>
            <h3>Add Transaction</h3>

            <ExpenseForm />

            <TransactionsList />
          </div>

          <div className={styles.expenseRight}>
            <h3>Expense Chart</h3>
            <ChartComponent />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExpenseTrackerPage;
