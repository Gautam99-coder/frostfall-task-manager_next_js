import { NextResponse } from "next/server";

export function jsonError(message, status = 400) {
  return NextResponse.json({ success: false, message }, { status });
}

export function positiveId(value) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}
