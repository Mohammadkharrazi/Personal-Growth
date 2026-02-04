/* eslint-disable @typescript-eslint/no-explicit-any */
export interface information {
  modal: string;
  note: string;
  date: string;
  errMsg: string;
  errCause: string;
  addDate: boolean;
  notesArr: noteData[];
}

export interface noteData {
  note: string;
  date: string;
  id: string;
}

export interface action {
  type: string;
  payload: string;
  payloadNoteData?: noteData | any;
  payloadNoteCheck?: boolean;
}

export interface props {
  note: string;
  date: string;
  addDate: boolean;
  errMsg: string;
  errCause: string;
  dispatch: (action: action) => void;
}

export interface propsForDisplay {
  note: noteData;
  dispatch: (action: action) => void;
}
