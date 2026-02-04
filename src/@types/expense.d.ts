import type { SetStateAction } from "react";

export interface transaction {
  amount: string;
  category: string;
  date: string;
  description?: string;
  id?: string;
}

export interface information extends transaction {
  errorMsg: string;
  errorCause: string;
}

export interface transactionItem {
  obj: transaction;
}

export interface action {
  type: string;
  payload: string;
}

export interface expenseContextTypes {
  totalBalance: number;
  totalExpense: number;
  totalIncome: number;
  transactions: transaction[];
  setTotalIncome: (value: SetStateAction<number>) => void;
  setTotalExpnese: (value: SetStateAction<number>) => void;
  setTransactions: (value: SetStateAction<transaction[]>) => void;
  handleDeleteTransactions: (id: string | undefined) => void;
}
