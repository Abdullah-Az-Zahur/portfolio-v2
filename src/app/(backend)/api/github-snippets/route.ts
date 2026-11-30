import { NextResponse } from "next/server";

const repository = "Abdullah-Az-Zahur/portfolio-v2";
const branch = "main";

const curatedSnippets = [
  {
    id: "public-project-cache",
    title: "Cached public project loader",
    description:
      "Loads project data from MongoDB and caches the result with a five-minute revalidation window and a tag for on-demand invalidation.",
    path: "src/lib/projects/getPublicProjects.ts",
    language: "TypeScript",
  },
  {
    id: "mongodb-connection",
    title: "Reusable MongoDB connection",
    description:
      "Reuses a connection and in-flight connection promise across requests, then clears failed connection state so later attempts can recover.",
    path: "src/lib/mongodb/connect.ts",
    language: "TypeScript",
  },
  {
    id: "project-skill-matching",
    title: "Alias-aware project skill matching",
    description:
      "Normalizes technology names and matches aliases so filters work consistently across different spellings and labels.",
    path: "src/shared/data/projectSkills.ts",
    language: "TypeScript",
  },
] as const;

export async function GET() {
  try {
    const snippets = await Promise.all(
      curatedSnippets.map(async (snippet) => {
        const encodedPath = snippet.path
          .split("/")
          .map(encodeURIComponent)
          .join("/");
        const sourceUrl = `https://raw.githubusercontent.com/${repository}/${branch}/${encodedPath}`;
        const response = await fetch(sourceUrl, {
          headers: { "User-Agent": "portfolio-v2" },
          next: { revalidate: 300 },
        });

        if (!response.ok) {
          throw new Error(
            `GitHub returned ${response.status} for ${snippet.path}.`,
          );
        }

        return {
          ...snippet,
          url: `https://github.com/${repository}/blob/${branch}/${encodedPath}`,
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
