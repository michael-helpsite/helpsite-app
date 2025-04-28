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

    session.flashMessage =
      "Your account was successfully confirmed. Please sign in.";
    session.flashType = "notice";
    await session.save();

    return NextResponse.redirect(new URL("/", req.url));
  } catch (error) {
    // @ts-ignore
    console.log(error.response.data);
    session.flashMessage = "Confirmation token is invalid";
    session.flashType = "alert";
    await session.save();

    return NextResponse.redirect(new URL("/resend_confirmation", req.url));
  }
}
