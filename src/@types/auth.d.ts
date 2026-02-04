import type { ReactNode } from "react";

export interface authProps {
  email: string;
  errCause: string;
  password: string;
  passwordVisible: boolean;
  btnText: string;
  setEmail: (value: React.SetStateAction<string>) => void;
  setPassword: (value: React.SetStateAction<string>) => void;
  setPassVisible: (value: React.SetStateAction<boolean>) => void;
  handleFunction: (e: { preventDefault: () => void }) => void;
  children: ReactNode;
}

export interface user {
  email: string;
  password: string;
  id: string;
}
