import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { sessionOptions, SessionData } from "@/lib/session";

export async function GET(req: NextRequest) {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);

  const flashMessage = session.flashMessage;
  const flashType = session.flashType;

  // After reading flash, clear it
  //session.flashMessage = null;
  //session.flashType = null;
  //await session.save();

  return NextResponse.json({ flashMessage, flashType });
}

export async function POST(req: NextRequest) {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions);

  const body = await req.json();

  session.flashMessage = body.flashMessage;
  session.flashType = body.flashType;
  await session.save();

  return NextResponse.json({ ok: true });
}
