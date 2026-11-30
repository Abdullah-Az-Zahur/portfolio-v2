import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb/connect";
import {
  defaultGithubSnippets,
  getGithubSnippetLanguage,
  getGithubSnippetRawUrl,
  getGithubSnippetSourceUrl,
  type GithubSnippetConfig,
} from "@/shared/data/githubSnippets";
import { SiteSettings } from "@/models/settings/SiteSettings";

export async function GET() {
  try {
    await connectToDatabase();
    const settings = await SiteSettings.findOne({ key: "github-snippets" })
      .lean<{ githubSnippets?: GithubSnippetConfig[] }>()
      .exec();
    const configuredSnippets =
      settings?.githubSnippets ?? defaultGithubSnippets;
    const activeSnippets = configuredSnippets
      .filter((snippet) => snippet.isActive)
      .sort((first, second) => first.order - second.order);

    const snippets = await Promise.all(
      activeSnippets.map(async (snippet) => {
        const response = await fetch(getGithubSnippetRawUrl(snippet.path), {
          headers: { "User-Agent": "portfolio-v2" },
          next: { revalidate: 300, tags: ["github-snippets"] },
        });

        if (!response.ok) {
          throw new Error(
            `GitHub returned ${response.status} for ${snippet.path}.`,
          );
        }

        return {
          ...snippet,
          language: getGithubSnippetLanguage(snippet.path),
          url: getGithubSnippetSourceUrl(snippet.path),
          code: (await response.text()).slice(0, 12000),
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
