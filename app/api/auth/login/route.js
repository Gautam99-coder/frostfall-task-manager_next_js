import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";
import { createToken, COOKIE_NAME } from "@/lib/auth";

export async function POST(request) {
  try {
    const body = await request.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json({ success: false, message: "Email and password are required." }, { status: 400 });
    }

    const [rows] = await pool.execute(
      "SELECT id, name, email, password FROM users WHERE email = ? LIMIT 1",
      [email]
    );
    if (!rows.length) {
      return NextResponse.json({ success: false, message: "Incorrect email or password." }, { status: 401 });
    }

    const userRow = rows[0];
    const validPassword = await bcrypt.compare(password, userRow.password);
    if (!validPassword) {
      return NextResponse.json({ success: false, message: "Incorrect email or password." }, { status: 401 });
    }

    const user = { id: userRow.id, name: userRow.name, email: userRow.email };
    const token = createToken(user);
    const response = NextResponse.json({ success: true, user });
    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7
    });
    return response;
  } catch (error) {
    console.error("LOGIN ERROR:", error);
    return NextResponse.json({ success: false, message: "Could not sign in. Please try again." }, { status: 500 });
  }
}
