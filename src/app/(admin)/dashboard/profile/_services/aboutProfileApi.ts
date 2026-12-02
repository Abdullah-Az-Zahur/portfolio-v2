import type { AboutEntry, NewAboutItem } from "../_types";
import {
  getResponseMessage,
  isRecord,
  parseAboutEntry,
  parseAboutEntries,
} from "../_utils/aboutProfileData";

const endpoint = "/api/dashboard/profile/about";

async function readResponseData(response: Response, fallback: string) {
  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new Error(fallback);
  }

  if (!response.ok) {
    throw new Error(getResponseMessage(data, fallback));
  }
  return data;
}

export async function fetchAboutEntries(): Promise<AboutEntry[]> {
  const data = await readResponseData(
    await fetch(endpoint),
    "Unable to load About content.",
  );
  const entries = isRecord(data) ? parseAboutEntries(data.entries) : null;
  if (!entries) {
    throw new Error("The server returned invalid About content.");
  }
  return entries;
}

export async function saveAboutEntry(entry: AboutEntry): Promise<AboutEntry> {
  const data = await readResponseData(
    await fetch(endpoint, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
    }),
    "Unable to save About item.",
  );
  const savedEntry = isRecord(data) ? data.entry : undefined;
  const parsedEntry = parseAboutEntry(savedEntry);
  if (!parsedEntry) {
    throw new Error("The server returned invalid About item data.");
  }
  return parsedEntry;
}

export async function createAboutEntry(
  item: NewAboutItem,
): Promise<AboutEntry> {
  const data = await readResponseData(
    await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item),
    }),
    "Unable to create About item.",
  );
  const createdEntry = isRecord(data) ? data.entry : undefined;
  const parsedEntry = parseAboutEntry(createdEntry);
  if (!parsedEntry) {
    throw new Error("The server returned invalid About item data.");
  }
  return parsedEntry;
}

export async function deleteAboutEntry(key: string) {
  await readResponseData(
    await fetch(`${endpoint}?key=${encodeURIComponent(key)}`, {
      method: "DELETE",
    }),
    "Unable to delete About item.",
  );
}
