import { NextRequest, NextResponse } from "next/server";
import api from "@/lib/axios";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("confirmation_token");

  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  try {
    await api.get(`${process.env.NEXT_PUBLIC_API_URL}/api/users/confirmation`, {
      params: { confirmation_token: token },
    });

    return NextResponse.redirect(new URL("/?confirmed=1", req.url));
  } catch {
    return NextResponse.redirect(
      new URL("/?error=confirmation_failed", req.url),
    );
  }
}
