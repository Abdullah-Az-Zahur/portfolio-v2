import { NextResponse } from "next/server";
import { getPublicSiteSettings } from "@/lib/site/getPublicSiteSettings";

export async function GET() {
  try {
    return NextResponse.json(await getPublicSiteSettings());
  } catch (error) {
    console.error("Failed to load public site settings", error);
    return NextResponse.json(
      { message: "Unable to load site settings." },
      { status: 500 },
    );
  }
}
