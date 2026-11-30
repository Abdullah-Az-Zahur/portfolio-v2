import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb/connect";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import {
  defaultGithubSnippets,
  GithubSnippetConfigError,
  getGithubSnippetRawUrl,
  getGithubSnippetSourcePaths,
  parseGithubSnippetConfigs,
} from "@/shared/data/githubSnippets";
import { SiteSettings } from "@/models/settings/SiteSettings";

const settingsKey = "github-snippets";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function GET() {
  const unauthorized = await requireAdmin();
  if (unauthorized) return unauthorized;

  try {
    await connectToDatabase();
    const settings = await SiteSettings.findOne({ key: settingsKey })
      .lean()
      .exec();
    const snippets = parseGithubSnippetConfigs(
      settings?.githubSnippets ?? defaultGithubSnippets,
    );

    return NextResponse.json({ snippets });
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
    const body: unknown = await request.json();
    if (!isRecord(body)) {
      return NextResponse.json(
        { message: "Provide a valid snippet settings object." },
        { status: 400 },
      );
    }

    const snippets = parseGithubSnippetConfigs(body.snippets);
    const unavailablePaths = await Promise.all(
      snippets.map(async (snippet) => {
        for (const sourcePath of getGithubSnippetSourcePaths(snippet.path)) {
          const response = await fetch(getGithubSnippetRawUrl(sourcePath), {
            method: "HEAD",
            headers: { "User-Agent": "portfolio-v2" },
            cache: "no-store",
          });
          if (response.ok) return null;
          if (response.status !== 404) {
            throw new Error(
              `GitHub returned ${response.status} for ${sourcePath}.`,
            );
          }
        }
        return snippet.path;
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
      error instanceof SyntaxError || error instanceof GithubSnippetConfigError;

    if (!isInvalidInput) {
      console.error("Failed to save GitHub snippets settings", error);
    }

    return NextResponse.json(
      { message: isInvalidInput ? message : "Unable to save code snippets." },
      { status: isInvalidInput ? 400 : 500 },
    );
  }
}
