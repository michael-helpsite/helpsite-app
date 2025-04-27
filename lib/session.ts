// lib/session.ts
import { SessionOptions } from "iron-session";

export type SessionData = {
  flashMessage?: string | null;
  flashType?: "success" | "error" | null;
};

export const defaultSession: SessionData = {
  flashMessage: null,
  flashType: null,
};

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_PASSWORD as string,
  cookieName: "myapp_session",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
  },
};
