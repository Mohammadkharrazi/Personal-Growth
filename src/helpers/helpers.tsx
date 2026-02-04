import { useLocation } from "react-router";
import type { user } from "../@types/auth";

function calcDaysDifferent(date: string): number {
  const today = new Date().getTime();
  const pickedTime = new Date(date).getTime();
  const diffrent = today - pickedTime;
  const daysDiffrent = Math.floor(diffrent / (1000 * 60 * 60 * 24));

  return daysDiffrent;
}

export function dateFormater(date: string): string {
  if (!date) return "";

  const formattedDate = new Intl.DateTimeFormat("en-Us", {
    year: "numeric",
    day: "numeric",
    month: "short",
  }).format(new Date(date));

  const renderedDate = dateDisplay(formattedDate);

  return renderedDate;
}

// this function is a simple date formater but dateFormater function uses dateDisplay function which is more user friendly and does not just simply return a raw date
export function formatDate(date: string): string {
  if (!date) return "";

  const formattedDate = new Intl.DateTimeFormat("en-Us", {
    year: "numeric",
    day: "numeric",
    month: "short",
  }).format(new Date(date));

  return formattedDate;
}

// for more userfriendly date display
export function dateDisplay(date: string): string {
  const daysDiffrent = calcDaysDifferent(date);

  let renderedDate;

  if (daysDiffrent === 0) {
    renderedDate = "Today";
  } else if (daysDiffrent === -1) {
    renderedDate = "Tomorrow";
  } else if (daysDiffrent === 1) {
    renderedDate = "Yesterday";
  } else if (daysDiffrent >= 2 && daysDiffrent <= 7) {
    renderedDate = new Date(date).toLocaleDateString("en", {
      weekday: "long",
    });
  } else {
    renderedDate = date;
  }

  return renderedDate;
}

export function firstLetterCapitalizer(word: string): string {
  const capitalized = word.charAt(0).toUpperCase() + word.slice(1);
  return capitalized;
}

export function calcRemainingDays(date: string): number {
  const daysDiffrent = calcDaysDifferent(date);

  if (daysDiffrent > 0) return 0;
  else return Math.abs(daysDiffrent);
}

export function getFromLocalStorage(query: string) {
  const stored = localStorage.getItem(query);
  try {
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error(`Failed to parse ${query} from localStorage`, e);
    return [];
  }
}

export function habitDaysPast(date: string): number {
  const daysDiffrent = calcDaysDifferent(date);

  return daysDiffrent;
}

export function signUpErrorHandling(
  users: user[],
  email: string,
  password: string
): string {
  if (email.trim() === "") return "email empty";
  if (password.trim() === "") return "password empty";

  const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;

  if (!emailRegex.test(email)) return "not valid email";

  const passChars = password.split("");
  let numCounter = 0;
  let charCounter = 0;
  for (const char of passChars) {
    if (!Number(char)) charCounter++;
    if (Number(char)) numCounter++;
  }

  if (numCounter === passChars.length || charCounter === passChars.length)
    return "password contains only chars or numbers";

  for (const userObj of users) {
    if (userObj.password === password) return "password taken";
  }

  return "";
}

export function loginErrorHandling(
  users: user[],
  email: string,
  password: string
): string {
  if (email.trim() === "") return "email empty";
  if (password.trim() === "") return "password empty";

  const userFound = users.filter(
    (obj) => obj.email === email && obj.password === password
  );

  if (userFound.length === 0) return "user not found";

  return "";
}

export function getUserIDFromURL() {
  const location = useLocation();
  const seachParams = new URLSearchParams(location.search);
  const userID = seachParams.get("user_id");

  return userID;
}
