import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatRailsError = (error: any): string => {
  const { errors } = error?.response?.data;

  if (Array.isArray(errors)) {
    return errors.join("\n");
  }

  return "Something went wrong!";
};

