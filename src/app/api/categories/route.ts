import { NextResponse } from "next/server";
import { getAllCategories, createCategory, deleteCategory } from "@/lib/store";

export async function GET() {
  const categories = getAllCategories();
  return NextResponse.json(categories);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, color } = body;

  if (!name || typeof name !== "string") {
    return NextResponse.json(
      { error: "Name is required" },
      { status: 400 }
    );
  }

  const category = createCategory(name.trim(), color ?? "#6366f1");
  return NextResponse.json(category, { status: 201 });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { error: "ID is required" },
      { status: 400 }
    );
  }

  const deleted = deleteCategory(id);
  if (!deleted) {
    return NextResponse.json(
      { error: "Category not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true });
}
