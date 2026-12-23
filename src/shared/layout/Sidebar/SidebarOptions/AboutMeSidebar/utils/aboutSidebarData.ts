import {
  aboutColorClass,
  aboutColorHoverClass,
  aboutIconOptions,
} from "@/shared/data/aboutIconOptions";
import type { SidebarCategory, SidebarItem } from "../types";
import { aboutSidebarCategories } from "../data/aboutSidebarCategories";

export type PublicAboutEntry = {
  category: string;
  group: string;
  key: string;
  label: string;
  iconKey?: string;
  color?: string;
  order?: number;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isPublicAboutEntry(value: unknown): value is PublicAboutEntry {
  return (
    isRecord(value) &&
    typeof value.category === "string" &&
    typeof value.group === "string" &&
    typeof value.key === "string" &&
    typeof value.label === "string" &&
    (value.iconKey === undefined || typeof value.iconKey === "string") &&
    (value.color === undefined || typeof value.color === "string") &&
    (value.order === undefined ||
      (typeof value.order === "number" && Number.isFinite(value.order)))
  );
}

function isAboutIconKey(value: string): value is keyof typeof aboutIconOptions {
  return Object.prototype.hasOwnProperty.call(aboutIconOptions, value);
}

function getIcon(iconKey: string | undefined) {
  return iconKey && isAboutIconKey(iconKey)
    ? aboutIconOptions[iconKey]
    : aboutIconOptions.user;
}

export function mapPublicAboutEntries(
  entries: PublicAboutEntry[],
): SidebarCategory[] {
  return aboutSidebarCategories.map((category) => ({
    ...category,
    groups: category.groups.map((group) => ({
      ...group,
      items: entries
        .filter(
          (entry) => entry.category === category.id && entry.group === group.id,
        )
        .sort((left, right) => (left.order ?? 0) - (right.order ?? 0))
        .map((entry): SidebarItem => {
          const color = entry.color ?? "blue";
          const colorClass = aboutColorClass(color);

          return {
            id: entry.key,
            title: entry.label,
            label: entry.label,
            icon: getIcon(entry.iconKey).icon,
            activeClass: `${colorClass} font-medium`,
            hoverClass: aboutColorHoverClass(color),
            iconClass: colorClass,
          };
        }),
    })),
  }));
}
