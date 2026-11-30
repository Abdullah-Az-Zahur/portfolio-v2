"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addTab } from "@/store/features/tabs/tabsSlice";
import { aboutIconOptions } from "@/shared/data/aboutIconOptions";
import { SidebarCategory, SidebarItem } from "../types";
import { aboutSidebarCategories } from "../data/aboutSidebarCategories";

type PublicAboutEntry = {
  category: string;
  group: string;
  key: string;
  label: string;
  iconKey: string;
  color: string;
  order?: number;
};

function isAboutIconKey(value: string): value is keyof typeof aboutIconOptions {
  return Object.prototype.hasOwnProperty.call(aboutIconOptions, value);
}

function mapPublicEntries(entries: PublicAboutEntry[]): SidebarCategory[] {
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
          const iconOption = isAboutIconKey(entry.iconKey)
            ? aboutIconOptions[entry.iconKey]
            : aboutIconOptions.user;
          const colorClass = `text-${entry.color}-500`;

          return {
            id: entry.key,
            title: entry.label,
            label: entry.label,
            icon: iconOption.icon,
            activeClass: `${colorClass} font-medium`,
            hoverClass: `hover:${colorClass}`,
            iconClass: colorClass,
          };
        }),
    })),
  }));
}

export function useAboutSidebar() {
  const dispatch = useAppDispatch();
  const { activeTab } = useAppSelector((state) => state.tabs);
  const [activeCategoryId, setActiveCategoryId] = useState("professional-info");
  const [mobileExpandedCategoryId, setMobileExpandedCategoryId] = useState<
    string | null
  >(null);
  const [categories, setCategories] = useState<SidebarCategory[]>(
    aboutSidebarCategories,
  );
  const [expandedDropdowns, setExpandedDropdowns] = useState<Set<string>>(
    () => new Set(["main-professional-info"]),
  );

  useEffect(() => {
    async function loadDynamicCategories() {
      try {
        const response = await fetch("/api/about");
        const data: unknown = await response.json();

        if (
          !response.ok ||
          !data ||
          typeof data !== "object" ||
          !("entries" in data) ||
          !Array.isArray(data.entries)
        ) {
          return;
        }

        setCategories(mapPublicEntries(data.entries as PublicAboutEntry[]));
      } catch {
        // Keep the built-in categories if dynamic content is unavailable.
      }
    }

    void loadDynamicCategories();
  }, []);

  const activeCategory =
    categories.find((category) => category.id === activeCategoryId) ??
    categories[0] ??
    aboutSidebarCategories[0];

  const handleCategorySwitch = (categoryId: string) => {
    const selectedCategory =
      categories.find((category) => category.id === categoryId) ??
      categories[0];

    if (!selectedCategory) return;
    setActiveCategoryId(categoryId);
    setExpandedDropdowns(new Set([`main-${selectedCategory.id}`]));
  };

  const handleMobileCategoryToggle = (categoryId: string) => {
    setActiveCategoryId(categoryId);
    setMobileExpandedCategoryId((currentCategoryId) =>
      currentCategoryId === categoryId ? null : categoryId,
    );
  };

  const toggleDropdown = (title: string) => {
    setExpandedDropdowns((current) => {
      const next = new Set(current);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      return next;
    });
  };

  const handleSidebarItemClick = (id: string, title: string) => {
    dispatch(addTab({ id, title }));
  };

  return {
    categories,
    activeCategory,
    mobileExpandedCategoryId,
    expandedDropdowns,
    isItemActive: (id: string) => activeTab === id,
    handleCategorySwitch,
    handleMobileCategoryToggle,
    toggleDropdown,
    handleSidebarItemClick,
  };
}
