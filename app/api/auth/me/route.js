import { NextResponse } from "next/server";
import { getUser } from "@/lib/getUser";

export async function GET() {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ success: false, user: null }, { status: 401 });
  }
  return NextResponse.json({ success: true, user });
}
