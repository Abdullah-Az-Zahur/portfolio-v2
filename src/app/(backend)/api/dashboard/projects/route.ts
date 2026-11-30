import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb/connect";
import { Project } from "@/models/projects/Project";
import { parseProjectInput, ProjectInputError } from "@/lib/projects/project";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { revalidateTag } from "next/cache";

export async function GET() {
  const unauthorized = await requireAdmin();

  if (unauthorized) {
    return unauthorized;
  }

  try {
    await connectToDatabase();
    const projects = await Project.find()
      .sort({ order: 1, createdAt: 1, _id: 1 })
      .lean();

    return NextResponse.json({ projects });
  } catch (error) {
    console.error("Failed to load projects", error);
    return NextResponse.json(
      { message: "Unable to load projects." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const unauthorized = await requireAdmin();

  if (unauthorized) {
    return unauthorized;
  }

  try {
    const input = parseProjectInput(await request.json());
    await connectToDatabase();
    const project = await Project.create(input);
    revalidateTag("public-projects", "max");
    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    if (error instanceof ProjectInputError || error instanceof SyntaxError) {
      return NextResponse.json(
        { message: error.message || "Invalid project data." },
        { status: 400 },
      );
    }
    console.error("Failed to create project", error);
    return NextResponse.json(
      { message: "Unable to create project." },
      { status: 500 },
    );
  }
}
