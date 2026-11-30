import { NextResponse } from "next/server";
import { isObjectIdOrHexString } from "mongoose";
import { connectToDatabase } from "@/lib/mongodb/connect";
import { Project } from "@/models/projects/Project";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { revalidateTag } from "next/cache";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isProjectIdArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.length <= 500 &&
    value.every(
      (id: unknown) => typeof id === "string" && isObjectIdOrHexString(id),
    )
  );
}

export async function PATCH(request: Request) {
  const unauthorized = await requireAdmin();

  if (unauthorized) {
    return unauthorized;
  }

  try {
    const body: unknown = await request.json();
    if (!isRecord(body)) {
      return NextResponse.json(
        { message: "Provide an ordered array of project ids." },
        { status: 400 },
      );
    }

    if (!isProjectIdArray(body.ids)) {
      return NextResponse.json(
        { message: "Provide up to 500 valid project ids in order." },
        { status: 400 },
      );
    }

    const normalizedIds = body.ids.map((id) => id.toLowerCase());
    if (new Set(normalizedIds).size !== normalizedIds.length) {
      return NextResponse.json(
        { message: "Project ids must be unique." },
        { status: 400 },
      );
    }

    await connectToDatabase();
    const projects = await Project.find().select("_id").lean().exec();
    const existingIds = new Set(
      projects.map((project) => String(project._id).toLowerCase()),
    );
    if (
      existingIds.size !== normalizedIds.length ||
      normalizedIds.some((id) => !existingIds.has(id))
    ) {
      return NextResponse.json(
        { message: "The project list changed. Reload it before reordering." },
        { status: 409 },
      );
    }

    await Project.bulkWrite(
      normalizedIds.map((id, order) => ({
        updateOne: { filter: { _id: id }, update: { $set: { order } } },
      })),
    );

    revalidateTag("public-projects", "max");
    return NextResponse.json({ reordered: true });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { message: "Provide a valid JSON request." },
        { status: 400 },
      );
    }
    console.error("Failed to reorder projects", error);
    return NextResponse.json(
      { message: "Unable to reorder projects." },
      { status: 500 },
    );
  }
}
