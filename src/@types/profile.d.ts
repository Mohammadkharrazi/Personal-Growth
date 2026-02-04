// type of every interest
export interface interest {
  id: string;
  value: string;
}

// types of the information that users give
export interface information {
  picFile: File | undefined;
  profilePicPath: string;
  firstName: string;
  lastName: string;
  errCause: string;
  errMsg: string;
  interests: interest[];
  features: string[];
}

// types of the action for reducer method
export interface action {
  type: string;
  payload: string;
  checkedPayload?: boolean;
  interestValuePayload?: string;
  profilePayload?: File;
}

// types for useContext hook
export interface contextTypes {
  profilePicPath: string;
  firstName: string;
  lastName: string;
  errCause: string;
  errMsg: string;
  features: string[];
  interests: interest[];
  dispatch: (action: action) => void;
  addInterestInput: () => void;
  deleteInterestInput: (id: string) => void;
  updateInterest: (id: string, value: string) => void;
  handleAddPic: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
