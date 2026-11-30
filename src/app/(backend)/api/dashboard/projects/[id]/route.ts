import { NextResponse } from "next/server";
import { isValidObjectId } from "mongoose";
import { connectToDatabase } from "@/lib/mongodb/connect";
import { Project } from "@/models/projects/Project";
import { parseProjectInput, ProjectInputError } from "@/lib/projects/project";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { revalidateTag } from "next/cache";

type RouteContext = { params: Promise<{ id: string }> };

async function getProjectId(context: RouteContext) {
  const { id } = await context.params;
  return isValidObjectId(id) ? id : null;
}

export async function GET(_request: Request, context: RouteContext) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const id = await getProjectId(context);

  if (!id)
    return NextResponse.json(
      { message: "Invalid project id." },
      { status: 400 },
    );

  try {
    await connectToDatabase();
    const project = await Project.findById(id).lean();
    if (project) return NextResponse.json({ project });

    return NextResponse.json(
      { message: "Project not found." },
      { status: 404 },
    );
  } catch (error) {
    console.error("Failed to load project", error);
    return NextResponse.json(
      { message: "Unable to load project." },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const id = await getProjectId(context);

  if (!id)
    return NextResponse.json(
      { message: "Invalid project id." },
      { status: 400 },
    );

  try {
    const input = parseProjectInput(await request.json());
    await connectToDatabase();
    const project = await Project.findByIdAndUpdate(id, input, {
      new: true,
      runValidators: true,
    }).lean();

    if (project) {
      revalidateTag("public-projects", "max");
      return NextResponse.json({ project });
    }

    return NextResponse.json(
      { message: "Project not found." },
      { status: 404 },
    );
  } catch (error) {
    if (error instanceof ProjectInputError || error instanceof SyntaxError) {
      return NextResponse.json(
        { message: error.message || "Invalid project data." },
        { status: 400 },
      );
    }
    console.error("Failed to update project", error);
    return NextResponse.json(
      { message: "Unable to update project." },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  const id = await getProjectId(context);

  if (!id)
    return NextResponse.json(
      { message: "Invalid project id." },
      { status: 400 },
    );

  try {
    await connectToDatabase();
    const result = await Project.findByIdAndDelete(id);
    if (result) {
      revalidateTag("public-projects", "max");
      return NextResponse.json({ deleted: true });
    }

    return NextResponse.json(
      { message: "Project not found." },
      { status: 404 },
    );
  } catch (error) {
    console.error("Failed to delete project", error);
    return NextResponse.json(
      { message: "Unable to delete project." },
      { status: 500 },
    );
  }
}
