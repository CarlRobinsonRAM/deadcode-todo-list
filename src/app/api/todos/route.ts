import { NextResponse } from "next/server";
import { getAllTodos, createTodo } from "@/lib/store";

export async function GET() {
  const todos = getAllTodos();
  return NextResponse.json(todos);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, priority } = body;

  if (!title || typeof title !== "string" || title.trim().length === 0) {
    return NextResponse.json(
      { error: "Title is required" },
      { status: 400 }
    );
  }

  const todo = createTodo(title.trim(), priority);
  return NextResponse.json(todo, { status: 201 });
}
