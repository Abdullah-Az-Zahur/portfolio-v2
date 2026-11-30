import { NextResponse } from "next/server";
import { getPublicProjects } from "@/lib/projects/getPublicProjects";

export async function GET() {
  try {
    return NextResponse.json({ projects: await getPublicProjects() });
  } catch (error) {
    console.error("Failed to load public projects", error);
    return NextResponse.json(
      { message: "Unable to load projects." },
      { status: 500 },
    );
  }
}
