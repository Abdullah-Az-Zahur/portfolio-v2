import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb/connect";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import { SiteSettings } from "@/models/settings/SiteSettings";
import {
  contactDetails,
  editableSiteLinkKeys,
  siteLinks,
  urlSiteLinkKeys,
  type EditableSiteLinks,
  type PublicSiteLinks,
} from "@/shared/data/siteLinks";
import { isSafeResourceUrl } from "@/shared/utils/resourceUrl";

const defaults: PublicSiteLinks = { ...siteLinks, ...contactDetails };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    await connectToDatabase();
    const settings = await SiteSettings.findOne({ key: "site-links" })
      .select(editableSiteLinkKeys.join(" "))
      .lean()
      .exec();
    const values = {} as EditableSiteLinks;
    for (const key of editableSiteLinkKeys) {
      const value = settings?.[key];
      values[key] =
        typeof value === "string" && value.trim() ? value : defaults[key];
    }
    return NextResponse.json(values);
  } catch (error) {
    console.error("Failed to load site settings", error);
    return NextResponse.json(
      { message: "Unable to load site settings." },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const body: unknown = await request.json();
    if (!isRecord(body)) {
      return NextResponse.json(
        { message: "Provide valid site link and contact data." },
        { status: 400 },
      );
    }

    const values = {} as EditableSiteLinks;
    for (const key of editableSiteLinkKeys) {
      values[key] = typeof body[key] === "string" ? body[key].trim() : "";
    }

    if (
      editableSiteLinkKeys.some(
        (key) => !values[key] || values[key].length > 2048,
      )
    ) {
      return NextResponse.json(
        {
          message:
            "All fields are required and must be within the length limit.",
        },
        { status: 400 },
      );
    }

    if (
      urlSiteLinkKeys.some((key) => !isSafeResourceUrl(values[key])) ||
      values.email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ||
      values.phone.length > 32 ||
      !/^\+?[0-9][0-9(). -]{5,30}$/.test(values.phone)
    ) {
      return NextResponse.json(
        { message: "Enter valid HTTPS links, email, and phone values." },
        { status: 400 },
      );
    }

    await connectToDatabase();
    const settings = await SiteSettings.findOneAndUpdate(
      { key: "site-links" },
      { $set: values, $setOnInsert: { key: "site-links" } },
      { new: true, upsert: true, runValidators: true, lean: true },
    ).exec();

    revalidateTag("public-site-settings", "max");
    return NextResponse.json(settings);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { message: "Provide a valid JSON request." },
        { status: 400 },
      );
    }
    console.error("Failed to save site settings", error);
    return NextResponse.json(
      { message: "Unable to save site settings." },
      { status: 500 },
    );
  }
}
