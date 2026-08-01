import styles from "./ChartComponent.module.css";

import { Chart as ChartJS } from "chart.js/auto";
import { Doughnut } from "react-chartjs-2";
import { useContext } from "react";
import { ExpenseContext } from "../../../context/ExpenseContext";
import type { transaction } from "../../../@types/expense";

ChartJS.register();

function ChartComponent() {
  const { transactions } = useContext(ExpenseContext);

  // filter main array by expense category so in chart i can render just expenses
  const expenses = transactions.filter((obj) => obj.category !== "salary");

  // here i will add the amount of same categories to each other so i will not get a new one for every expense
  const concatCategories = expenses.reduce(
    (acc: transaction[], obj: transaction) => {
      const existing = acc.find((item) => item.category === obj.category);

      if (existing) {
        existing.amount = String(Number(existing.amount) + Number(obj.amount));
      } else {
        acc.push({ ...obj });
      }

      return acc;
    },
    [],
  );

  return (
    <div className={styles.chartPlaceholder}>
      {concatCategories.length ? (
        <Doughnut
          data={{
            labels: concatCategories.map((obj) => obj.category),
            datasets: [
              {
                label: "Expense",
                data: concatCategories.map((obj) => +obj.amount),
                backgroundColor: [
                  "rgba(30, 50, 100, 0.9)",
                  "rgba(100, 180, 160, 0.8)",
                  "rgba(100, 200, 220, 0.7)",
                  "rgba(140, 130, 190, 0.6)",
                  "rgba(160, 190, 230, 0.4)",
                ],
              },
            ],
          }}
        />
      ) : (
        <p>Add to expenses to see the chart</p>
      )}
    </div>
  );
}

export default ChartComponent;
