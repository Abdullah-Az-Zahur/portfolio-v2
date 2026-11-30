import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb/connect";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import {
  defaultGithubSnippets,
  getGithubSnippetRawUrl,
  parseGithubSnippetConfigs,
} from "@/shared/data/githubSnippets";
import { SiteSettings } from "@/models/settings/SiteSettings";

const settingsKey = "github-snippets";

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    await connectToDatabase();
    const settings = await SiteSettings.findOne({ key: settingsKey })
      .lean()
      .exec();

    return NextResponse.json({
      snippets: settings?.githubSnippets ?? defaultGithubSnippets,
    });
  } catch (error) {
    console.error("Failed to load GitHub snippets settings", error);
    return NextResponse.json(
      { message: "Unable to load code snippet settings." },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    const body = (await request.json()) as { snippets?: unknown };
    const snippets = parseGithubSnippetConfigs(body.snippets);
    const unavailablePaths = await Promise.all(
      snippets.map(async (snippet) => {
        const response = await fetch(getGithubSnippetRawUrl(snippet.path), {
          method: "HEAD",
          headers: { "User-Agent": "portfolio-v2" },
          cache: "no-store",
        });
        return response.ok ? null : snippet.path;
      }),
    );
    const missingPaths = unavailablePaths.filter(
      (path): path is string => path !== null,
    );

    if (missingPaths.length > 0) {
      return NextResponse.json(
        {
          message: `GitHub could not find these files on main: ${missingPaths.join(", ")}.`,
        },
        { status: 400 },
      );
    }

    await connectToDatabase();
    const settings = await SiteSettings.findOneAndUpdate(
      { key: settingsKey },
      {
        $set: { githubSnippets: snippets },
        $setOnInsert: { key: settingsKey },
      },
      { new: true, upsert: true, runValidators: true, lean: true },
    ).exec();

    revalidateTag("github-snippets", "max");
    return NextResponse.json({
      snippets: settings?.githubSnippets ?? snippets,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid request.";
    const isInvalidInput =
      error instanceof SyntaxError ||
      message.includes("Snippet") ||
      message.includes("Snippets") ||
      message.includes("Source path");

    if (!isInvalidInput) {
      console.error("Failed to save GitHub snippets settings", error);
    }

    return NextResponse.json(
      { message: isInvalidInput ? message : "Unable to save code snippets." },
      { status: isInvalidInput ? 400 : 500 },
    );
  }
}
