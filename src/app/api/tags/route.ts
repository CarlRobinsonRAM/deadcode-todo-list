import { NextResponse } from "next/server";
import { getAllTags, createTag, deleteTag } from "@/lib/store";

export async function GET() {
  const tags = getAllTags();
  return NextResponse.json(tags);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name } = body;

  if (!name || typeof name !== "string") {
    return NextResponse.json(
      { error: "Name is required" },
      { status: 400 }
    );
  }

  const tag = createTag(name.trim());
  return NextResponse.json(tag, { status: 201 });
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

  const deleted = deleteTag(id);
  if (!deleted) {
    return NextResponse.json(
      { error: "Tag not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true });
}
