import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { getUser } from "@/lib/getUser";
import { positiveId } from "@/lib/http";

const VALID_STATUSES = ["pending", "in-progress", "completed"];

async function getOwnedTask(taskId, userId) {
  const [rows] = await pool.execute(
    "SELECT id, title, description, status, created_at, updated_at FROM tasks WHERE id = ? AND user_id = ? LIMIT 1",
    [taskId, userId]
  );
  return rows[0] || null;
}

export async function GET(request, { params }) {
  try {
    const user = await getUser();
    if (!user) return NextResponse.json({ success: false, message: "Please sign in." }, { status: 401 });

    const { id } = await params;
    const taskId = positiveId(id);
    if (!taskId) return NextResponse.json({ success: false, message: "Invalid task ID." }, { status: 400 });

    const task = await getOwnedTask(taskId, user.id);
    if (!task) return NextResponse.json({ success: false, message: "Task not found." }, { status: 404 });

    return NextResponse.json({ success: true, task });
  } catch (error) {
    console.error("GET TASK ERROR:", error);
    return NextResponse.json({ success: false, message: "Could not load task." }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const user = await getUser();
    if (!user) return NextResponse.json({ success: false, message: "Please sign in." }, { status: 401 });

    const { id } = await params;
    const taskId = positiveId(id);
    if (!taskId) return NextResponse.json({ success: false, message: "Invalid task ID." }, { status: 400 });

    const body = await request.json();
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    const status = body.status;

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
      `UPDATE tasks SET title = ?, description = ?, status = ?
       WHERE id = ? AND user_id = ?`,
      [title, description || null, status, taskId, user.id]
    );

    const task = await getOwnedTask(taskId, user.id);
    if (!task) return NextResponse.json({ success: false, message: "Task not found." }, { status: 404 });

    return NextResponse.json({ success: true, message: "Task updated.", task });
  } catch (error) {
    console.error("UPDATE TASK ERROR:", error);
    return NextResponse.json({ success: false, message: "Could not update task." }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const user = await getUser();
    if (!user) return NextResponse.json({ success: false, message: "Please sign in." }, { status: 401 });

    const { id } = await params;
    const taskId = positiveId(id);
    if (!taskId) return NextResponse.json({ success: false, message: "Invalid task ID." }, { status: 400 });

    const [result] = await pool.execute(
      "DELETE FROM tasks WHERE id = ? AND user_id = ?",
      [taskId, user.id]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json({ success: false, message: "Task not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Task deleted." });
  } catch (error) {
    console.error("DELETE TASK ERROR:", error);
    return NextResponse.json({ success: false, message: "Could not delete task." }, { status: 500 });
  }
}
