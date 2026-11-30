export type RepositorySnippet = {
  id: string;
  title: string;
  description: string;
  path: string;
  language: string | null;
  url: string;
  code: string;
};

export type SnippetLoadStatus = "loading" | "ready" | "error";
