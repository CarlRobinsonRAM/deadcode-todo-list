import { NextResponse } from "next/server";
import { getAllTodos } from "@/lib/store";
import { exportTodos } from "@/utils/todoHelpers";
import { ExportOptions } from "@/lib/types";

export async function POST(request: Request) {
  const body: ExportOptions = await request.json();
  const todos = getAllTodos();
  const exported = exportTodos(todos, body);

  const contentTypes: Record<string, string> = {
    json: "application/json",
    csv: "text/csv",
    markdown: "text/markdown",
  };

  return new NextResponse(exported, {
    headers: {
      "Content-Type": contentTypes[body.format] ?? "text/plain",
      "Content-Disposition": `attachment; filename="todos.${body.format}"`,
    },
  });
}
