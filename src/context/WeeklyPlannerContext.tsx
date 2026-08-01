import {
  createContext,
  useEffect,
  useReducer,
  type FC,
  type ReactNode,
} from "react";
import type { action, contextTypes, information } from "../@types/weekly";
import { getFromLocalStorage } from "../helpers/helpers";

const WeeklyPlannerContext = createContext<contextTypes>({} as contextTypes);

// for useReducer hook
const initialState: information = {
  status: "closeModal",
  day: "",
  planTitle: "",
  fromHour: "",
  toHour: "",
  errorMsg: "",
  errorCause: "",
  activateTime: false,
  allPlans: getFromLocalStorage("allPlans"),
};

function reducer(state: information, action: action): information {
  try {
    switch (action.type) {
      case "openModal":
        return { ...state, status: "openModal", day: action.payload };
      case "cancelModal":
        return initialState;

      case "enterPlanTitle":
        // this error will appear when user write number in plan title
        if (Number(action.payload)) {
          throw new Error("Plan title should not include number", {
            cause: "planTitle",
          });
        }
        return {
          ...state,
          planTitle: action.payload,
          errorCause: "",
          errorMsg: "",
        };
      case "enterFromHour":
        return { ...state, fromHour: action.payload };
      case "enterToHour":
        return { ...state, toHour: action.payload };
      case "planTitleError":
        return { ...state, errorCause: "planTitle", errorMsg: action.payload };

      case "fromHourError":
        return { ...state, errorCause: "fromHour", errorMsg: action.payload };
      case "toHourError":
        return { ...state, errorCause: "toHour", errorMsg: action.payload };

      case "addPlan":
        return {
          ...state,
          status: "closeModal",
          day: "",
          planTitle: "",
          fromHour: "",
          toHour: "",
          errorCause: "",
          errorMsg: "",
          activateTime: false,
          allPlans: [...state.allPlans, action.planDataPayload],
        };

      case "deletePlan":
        return {
          ...state,
          allPlans: state.allPlans.filter(
            (planObject) => planObject.id !== action.payload,
          ),
        };

      case "changeActivateTime":
        return {
          ...state,
          activateTime: !state.activateTime,
          fromHour: "",
          toHour: "",
        };
      default:
        return state;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    return { ...state, errorCause: err.cause, errorMsg: err.message };
  }
}

const WeeklyPlannerProvider: FC<{ children: ReactNode }> = function ({
  children,
}) {
  const [
    {
      status,
      day,
      planTitle,
      toHour,
      fromHour,
      errorCause,
      errorMsg,
      activateTime,
      allPlans,
    },
    dispatch,
  ] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem("allPlans", JSON.stringify(allPlans));
  }, [allPlans]);

  return (
    <WeeklyPlannerContext.Provider
      value={{
        status,
        day,
        planTitle,
        toHour,
        fromHour,
        errorCause,
        errorMsg,
        activateTime,
        allPlans,
        dispatch,
      }}
    >
      {children}
    </WeeklyPlannerContext.Provider>
  );
};

export { WeeklyPlannerContext, WeeklyPlannerProvider };
