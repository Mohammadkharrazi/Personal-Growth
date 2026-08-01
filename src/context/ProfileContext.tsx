/* eslint-disable @typescript-eslint/no-explicit-any */
import { createContext, useReducer, type FC, type ReactNode } from "react";
import type { action, contextTypes, information } from "../@types/profile";

const ProfileContext = createContext<contextTypes>({} as contextTypes);

// initial state for useReducer hook
const initialState: information = {
  picFile: undefined,
  profilePicPath: "",
  firstName: "",
  lastName: "",
  errCause: "",
  errMsg: "",
  interests: [{ id: Date.now().toString(), value: "" }],
  features: ["Expense-Tracker", "Note-List", "Weekly-Planner", "Articles"],
};

// reducer function for useReducer hook
function reducer(state: information, action: action): information {
  try {
    switch (action.type) {
      case "enterProfile":
        return {
          ...state,
          errCause: "",
          errMsg: "",
          profilePicPath: action.payload,
          picFile: action.profilePayload,
        };
      case "enterFirstName":
        if (Number(action.payload))
          throw new Error("First name should not include numbers", {
            cause: "firstName",
          });
        return {
          ...state,
          errCause: "",
          errMsg: "",
          firstName: action.payload,
        };
      case "enterLastName":
        if (Number(action.payload))
          throw new Error("First name should not include numbers", {
            cause: "lastName",
          });
        return {
          ...state,
          errCause: "",
          errMsg: "",
          lastName: action.payload,
        };
      case "updateInterest":
        // eslint-disable-next-line no-case-declarations
        const interestValue = action.interestValuePayload as string;

        return {
          ...state,
          interests: state.interests.map((interest) =>
            interest.id === action.payload
              ? { ...interest, value: interestValue }
              : interest,
          ),
        };
      case "enterFeatures":
        return {
          ...state,
          features: action.checkedPayload
            ? [...state.features, action.payload]
            : state.features.filter((item) => item !== action.payload),
        };

      case "addInterestInput":
        return {
          ...state,
          interests: [...state.interests, { id: action.payload, value: "" }],
        };
      case "deleteInterest":
        return {
          ...state,
          interests: state.interests.filter(
            (interest) => interest.id !== action.payload,
          ),
        };
      case "removePic":
        return { ...state, profilePicPath: "", picFile: undefined };

      case "imageError":
        return { ...state, errCause: "profilePic", errMsg: action.payload };
      case "firstNameError":
        return { ...state, errCause: "firstName", errMsg: action.payload };
      case "lastNameError":
        return { ...state, errCause: "lastName", errMsg: action.payload };
      case "featuresError":
        return { ...state, errCause: "features", errMsg: action.payload };
      default:
        return { ...state };
    }
  } catch (err: any) {
    return { ...state, errCause: err.cause, errMsg: err.message };
  }
}

const ProfileProvider: FC<{ children: ReactNode }> = function ({ children }) {
  const [
    {
      profilePicPath,
      firstName,
      lastName,
      errCause,
      errMsg,
      interests,
      features,
    },
    dispatch,
  ] = useReducer(reducer, initialState);

  // this function will add one element to increase length of the array
  function addInterestInput() {
    const newId = Date.now().toString();
    dispatch({ type: "addInterestInput", payload: newId });
  }

  // this will  delete interests input element
  function deleteInterestInput(id: string) {
    dispatch({ type: "deleteInterest", payload: id });
  }

  // with this, every interest input is an controled element
  function updateInterest(id: string, value: string) {
    dispatch({
      type: "updateInterest",
      payload: id,
      interestValuePayload: value,
    });
  }

  const handleAddPic = function (e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      dispatch({
        type: "imageError",
        payload: "Please select a valid image file",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;

      dispatch({
        type: "enterProfile",
        payload: base64,
        profilePayload: file,
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <ProfileContext.Provider
      value={{
        dispatch,
        profilePicPath,
        firstName,
        lastName,
        interests,
        errCause,
        errMsg,
        features,
        addInterestInput,
        deleteInterestInput,
        updateInterest,
        handleAddPic,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

export { ProfileProvider, ProfileContext };
