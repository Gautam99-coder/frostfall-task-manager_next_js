import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { getUser } from "@/lib/getUser";

const VALID_STATUSES = ["pending", "in-progress", "completed"];

export async function GET(request) {
  try {
    const user = await getUser();
    if (!user) return NextResponse.json({ success: false, message: "Please sign in." }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const search = (searchParams.get("search") || "").trim().slice(0, 100);
    const status = searchParams.get("status") || "all";
    const pageRaw = Number(searchParams.get("page") || 1);
    const page = Number.isSafeInteger(pageRaw) && pageRaw > 0 ? Math.min(pageRaw, 100000) : 1;
    const limit = 8;
    const offset = (page - 1) * limit;

    const conditions = ["user_id = ?"];
    const values = [user.id];

    if (search) {
      conditions.push("(title LIKE ? OR description LIKE ?)");
      values.push(`%${search}%`, `%${search}%`);
    }
    if (status !== "all" && VALID_STATUSES.includes(status)) {
      conditions.push("status = ?");
      values.push(status);
    }

    const where = conditions.join(" AND ");
    const [countRows] = await pool.execute(
      `SELECT COUNT(*) AS total FROM tasks WHERE ${where}`,
      values
    );
    const total = Number(countRows[0].total || 0);
    const [tasks] = await pool.execute(
      `SELECT id, title, description, status, created_at, updated_at
       FROM tasks WHERE ${where}
       ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`,
      [...values, limit, offset]
    );

    return NextResponse.json({
      success: true,
      tasks,
      pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) }
    });
  } catch (error) {
    console.error("LIST TASKS ERROR:", error);
    return NextResponse.json({ success: false, message: "Could not load tasks." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const user = await getUser();
    if (!user) return NextResponse.json({ success: false, message: "Please sign in." }, { status: 401 });

    const body = await request.json();
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    const status = body.status || "pending";

    if (!title || title.length > 255) {
      return NextResponse.json({ success: false, message: "Task title is required (maximum 255 characters)." }, { status: 400 });
    }
    if (description.length > 5000) {
      return NextResponse.json({ success: false, message: "Description must be 5,000 characters or fewer." }, { status: 400 });
    }
    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json({ success: false, message: "Choose a valid task status." }, { status: 400 });
    }

    const [result] = await pool.execute(
      "INSERT INTO tasks (title, description, status, user_id) VALUES (?, ?, ?, ?)",
      [title, description || null, status, user.id]
    );

    return NextResponse.json(
      { success: true, message: "Task created.", task: { id: result.insertId, title, description, status } },
      { status: 201 }
    );
  } catch (error) {
    console.error("CREATE TASK ERROR:", error);
    return NextResponse.json({ success: false, message: "Could not create task. Check the server terminal if this continues." }, { status: 500 });
  }
}
