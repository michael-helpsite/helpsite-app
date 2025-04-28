import { SessionOptions } from "iron-session";

export type SessionData = {
  flashMessage?: string | null;
  flashType?: "alert" | "notice" | null;
};

export const defaultSession: SessionData = {
  flashMessage: null,
  flashType: null,
};

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_PASSWORD as string,
  cookieName: process.env.SESSION_COOKIE as string,
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
  },
};
