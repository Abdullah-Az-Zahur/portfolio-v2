import type { AboutCategory, AboutEntry, NewAboutItem } from "../_types";

export const emptyAboutItem: NewAboutItem = {
  key: "",
  category: "",
  group: "",
  label: "",
  content: "",
  iconKey: "user",
  color: "blue",
  resourceUrl: "",
  showResource: false,
};

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function isAboutEntry(value: unknown): value is AboutEntry {
  return (
    isRecord(value) &&
    typeof value.key === "string" &&
    typeof value.category === "string" &&
    typeof value.group === "string" &&
    typeof value.label === "string" &&
    typeof value.content === "string" &&
    typeof value.iconKey === "string" &&
    typeof value.color === "string" &&
    (value.resourceUrl === undefined ||
      typeof value.resourceUrl === "string") &&
    (value.showResource === undefined ||
      typeof value.showResource === "boolean") &&
    (value.order === undefined || typeof value.order === "number")
  );
}

export function parseAboutEntries(value: unknown): AboutEntry[] | null {
  if (!Array.isArray(value)) return null;

  const entries: AboutEntry[] = [];
  for (const entry of value) {
    if (!isAboutEntry(entry)) return null;
    entries.push(entry);
  }
  return entries;
}

export function getResponseMessage(value: unknown, fallback: string) {
  return isRecord(value) && typeof value.message === "string"
    ? value.message
    : fallback;
}

export function groupAboutEntries(entries: AboutEntry[]): AboutCategory[] {
  const categories = new Map<string, AboutCategory>();

  for (const entry of entries) {
    let category = categories.get(entry.category);
    if (!category) {
      category = { id: entry.category, label: entry.category, groups: [] };
      categories.set(entry.category, category);
    }

    let group = category.groups.find((item) => item.id === entry.group);
    if (!group) {
      group = { id: entry.group, label: entry.group, items: [] };
      category.groups.push(group);
    }
    group.items.push(entry);
  }

  return Array.from(categories.values()).map((category) => ({
    ...category,
    groups: category.groups
      .map((group) => ({
        ...group,
        items: [...group.items].sort(
          (left, right) => (left.order ?? 0) - (right.order ?? 0),
        ),
      }))
      .sort((left, right) => left.label.localeCompare(right.label)),
  }));
}
