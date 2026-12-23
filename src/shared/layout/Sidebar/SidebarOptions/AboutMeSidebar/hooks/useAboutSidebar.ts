"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addTab } from "@/store/features/tabs/tabsSlice";
import type { SidebarCategory } from "../types";
import { aboutSidebarCategories } from "../data/aboutSidebarCategories";
import {
  isPublicAboutEntry,
  mapPublicAboutEntries,
} from "../utils/aboutSidebarData";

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
    const controller = new AbortController();

    async function loadDynamicCategories() {
      try {
        const response = await fetch("/api/about", {
          signal: controller.signal,
        });
        const data: unknown = await response.json();

        if (!response.ok) {
          throw new Error("Unable to load About sidebar content.");
        }

        if (
          !data ||
          typeof data !== "object" ||
          !("entries" in data) ||
          !Array.isArray(data.entries) ||
          !data.entries.every(isPublicAboutEntry)
        ) {
          throw new Error("The About sidebar response has an invalid format.");
        }

        setCategories(mapPublicAboutEntries(data.entries));
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(
            "Unable to load dynamic About sidebar content; using defaults.",
            error,
          );
        }
      }
    }

    void loadDynamicCategories();
    return () => controller.abort();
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
