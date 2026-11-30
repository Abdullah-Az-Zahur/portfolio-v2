import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { connectToDatabase } from "@/lib/mongodb/connect";
import { AboutEntry } from "@/models/profile/AboutEntry";
import {
  isDuplicateKeyError,
  isValidOptionalEntryData,
  readRequestBody,
} from "./_utils/validation";

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    await connectToDatabase();
    const entries = await AboutEntry.find()
      .sort({ category: 1, group: 1, order: 1 })
      .lean();
    return NextResponse.json({ entries });
  } catch (error) {
    console.error("Failed to load About content", error);
    return NextResponse.json(
      { message: "Unable to load About content." },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const body = await readRequestBody(request);
  if (
    !body ||
    typeof body.key !== "string" ||
    typeof body.content !== "string"
  ) {
    return NextResponse.json(
      { message: "A content key and value are required." },
      { status: 400 },
    );
  }
  if (!isValidOptionalEntryData(body)) {
    return NextResponse.json(
      { message: "About item data is invalid." },
      { status: 400 },
    );
  }
  if (
    body.key.length > 100 ||
    body.content.length > 10000 ||
    (body.label !== undefined &&
      (typeof body.label !== "string" || body.label.length > 120))
  ) {
    return NextResponse.json(
      { message: "About item data is invalid or exceeds the allowed limits." },
      { status: 400 },
    );
  }

  try {
    await connectToDatabase();
    const changes: Record<string, unknown> = { content: body.content };
    if (typeof body.label === "string") changes.label = body.label;
    if (typeof body.iconKey === "string") changes.iconKey = body.iconKey;
    if (typeof body.color === "string") changes.color = body.color;
    if (typeof body.resourceUrl === "string") {
      changes.resourceUrl = body.resourceUrl.trim();
    }
    if (typeof body.showResource === "boolean") {
      changes.showResource = body.showResource;
    }

    const entry = await AboutEntry.findOneAndUpdate(
      { key: body.key },
      { $set: changes },
      { new: true, runValidators: true },
    ).lean();
    if (!entry) {
      return NextResponse.json(
        { message: "Unknown About content key." },
        { status: 400 },
      );
    }
    return NextResponse.json({ entry });
  } catch (error) {
    console.error("Failed to save About content", error);
    return NextResponse.json(
      { message: "Unable to save About content." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const body = await readRequestBody(request);
  if (
    !body ||
    typeof body.key !== "string" ||
    typeof body.category !== "string" ||
    typeof body.group !== "string" ||
    typeof body.label !== "string" ||
    typeof body.content !== "string"
  ) {
    return NextResponse.json(
      { message: "Category, group, key, label, and content are required." },
      { status: 400 },
    );
  }
  if (!isValidOptionalEntryData(body)) {
    return NextResponse.json(
      { message: "About item data is invalid." },
      { status: 400 },
    );
  }
  if (
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(body.key) ||
    body.key.length > 100 ||
    body.category.length > 100 ||
    body.group.length > 100 ||
    body.label.length > 120 ||
    body.content.length > 10000
  ) {
    return NextResponse.json(
      { message: "About item data is invalid or exceeds the allowed limits." },
      { status: 400 },
    );
  }

  try {
    await connectToDatabase();
    const entry = await AboutEntry.create({
      key: body.key,
      category: body.category,
      group: body.group,
      label: body.label,
      content: body.content,
      iconKey: typeof body.iconKey === "string" ? body.iconKey : "user",
      color: typeof body.color === "string" ? body.color : "blue",
      resourceUrl:
        typeof body.resourceUrl === "string" ? body.resourceUrl.trim() : "",
      showResource:
        typeof body.showResource === "boolean" ? body.showResource : false,
      order: 0,
    });
    return NextResponse.json({ entry }, { status: 201 });
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      return NextResponse.json(
        { message: "An About item with this key already exists." },
        { status: 409 },
      );
    }
    console.error("Failed to create About item", error);
    return NextResponse.json(
      { message: "Unable to create About item." },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const key = new URL(request.url).searchParams.get("key");
  if (!key) {
    return NextResponse.json(
      { message: "A content key is required." },
      { status: 400 },
    );
  }

  try {
    await connectToDatabase();
    await AboutEntry.deleteOne({ key });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("Failed to delete About content", error);
    return NextResponse.json(
      { message: "Unable to delete About content." },
      { status: 500 },
    );
  }
}
