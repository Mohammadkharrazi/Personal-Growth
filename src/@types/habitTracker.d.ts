/* eslint-disable @typescript-eslint/no-explicit-any */
export interface information {
  modal: string;
  habit: string;
  habitType: string;
  goodHabitsArr: habitData[];
  badHabitsArr: habitData[];
  errMsg: string;
  errCause: string;
}

export interface habitData {
  habit: string;
  habitType: string;
  id: string;
  date: string;
}

export interface action {
  type: string;
  payload: string;
  payloadData?: habitData | any;
}

export interface props {
  habit: string;
  habitType: string;
  errCause: string;
  errMsg: string;
  dispatch: (action: action) => void;
}

export interface propsForDisplay {
  habit: habitData;
  dispatch: (action: action) => void;
}
