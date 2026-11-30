import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb/connect";
import {
  defaultGithubSnippets,
  getGithubSnippetLanguage,
  getGithubSnippetRawUrl,
  getGithubSnippetSourcePaths,
  getGithubSnippetSourceUrl,
  parseGithubSnippetConfigs,
  type GithubSnippetConfig,
} from "@/shared/data/githubSnippets";
import { SiteSettings } from "@/models/settings/SiteSettings";

async function fetchSnippetSource(path: string) {
  for (const sourcePath of getGithubSnippetSourcePaths(path)) {
    const response = await fetch(getGithubSnippetRawUrl(sourcePath), {
      headers: { "User-Agent": "portfolio-v2" },
      next: { revalidate: 300, tags: ["github-snippets"] },
    });

    if (response.ok) {
      return { path: sourcePath, code: await response.text() };
    }
    if (response.status !== 404) {
      throw new Error(`GitHub returned ${response.status} for ${sourcePath}.`);
    }
  }

  throw new Error(`GitHub could not find a source file for ${path}.`);
}

export async function GET() {
  try {
    await connectToDatabase();
    const settings = await SiteSettings.findOne({ key: "github-snippets" })
      .lean<{ githubSnippets?: GithubSnippetConfig[] }>()
      .exec();
    const configuredSnippets = parseGithubSnippetConfigs(
      settings?.githubSnippets ?? defaultGithubSnippets,
    );
    const activeSnippets = configuredSnippets
      .filter((snippet) => snippet.isActive)
      .sort((first, second) => first.order - second.order);

    const snippets = await Promise.all(
      activeSnippets.map(async (snippet) => {
        const source = await fetchSnippetSource(snippet.path);
        return {
          ...snippet,
          path: source.path,
          language: getGithubSnippetLanguage(source.path),
          url: getGithubSnippetSourceUrl(source.path),
          code: source.code.slice(0, 12000),
        };
      }),
    );

    return NextResponse.json(snippets, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=1800",
      },
    });
  } catch (error) {
    console.error("Failed to load GitHub repository snippets", error);
    return NextResponse.json(
      { message: "Unable to load code snippets from GitHub." },
      { status: 502 },
    );
  }
}
