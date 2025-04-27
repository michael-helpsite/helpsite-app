import { getIronSession } from "iron-session";
import { sessionOptions, SessionData } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import api from "@/lib/axios";

export async function GET(req: NextRequest) {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);

  const { searchParams } = new URL(req.url);
  const token = searchParams.get("confirmation_token");

  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  try {
    await api.get(`${process.env.NEXT_PUBLIC_API_URL}/api/users/confirmation`, {
      params: { confirmation_token: token },
    });

    session.flashMessage = "Account confirmed successfully!";
    session.flashType = "success";
    await session.save();

    return NextResponse.redirect(new URL("/", req.url));
  } catch {
    session.flashMessage = "Confirmation failed.";
    session.flashType = "error";
    await session.save();

    return NextResponse.redirect(new URL("/", req.url));
  }
}
