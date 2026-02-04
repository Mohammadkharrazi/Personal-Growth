/* eslint-disable @typescript-eslint/no-explicit-any */
export interface information {
  status: string;
  day: string;
  planTitle: string;
  fromHour: string;
  toHour: string;
  errorMsg: string;
  errorCause: string;
  activateTime: boolean;
  allPlans: planData[];
}

export interface action {
  type: string;
  payload: string;
  planDataPayload?: planData | any;
}

export interface props {
  day: string;
}

export interface planData {
  planTitle: string;
  fromHour: string;
  toHour: string;
  day: string;
  id: string;
}

export interface contextTypes {
  status: string;
  planTitle: string;
  fromHour: string;
  toHour: string;
  errorMsg: string;
  errorCause: string;
  activateTime: boolean;
  allPlans: planData[];
  day: string;
  dispatch: (action: action) => void;
}
