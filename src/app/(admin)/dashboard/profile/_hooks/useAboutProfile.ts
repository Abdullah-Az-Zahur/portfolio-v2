"use client";

import { useEffect, useMemo, useState } from "react";
import type { AboutEntry, NewAboutItem } from "../_types";
import { fetchAboutEntries } from "../_services/aboutProfileApi";
import { emptyAboutItem, groupAboutEntries } from "../_utils/aboutProfileData";
import { useAboutEntryActions } from "./useAboutEntryActions";

export function useAboutProfile() {
  const [entries, setEntries] = useState<AboutEntry[]>([]);
  const [newItem, setNewItem] = useState<NewAboutItem>(emptyAboutItem);
  const [showNewItem, setShowNewItem] = useState(false);
  const [message, setMessage] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const { savingKey, saveEntry, createEntry, deleteEntry } =
    useAboutEntryActions({
      newItem,
      setEntries,
      setNewItem,
      setShowNewItem,
      setMessage,
    });

  useEffect(() => {
    async function loadEntries() {
      try {
        const loadedEntries = await fetchAboutEntries();
        setEntries(loadedEntries);
        setActiveCategory(
          (current) => current || loadedEntries[0]?.category || "",
        );
      } catch (error) {
        setMessage(
          error instanceof Error
            ? error.message
            : "Unable to reach the About content API.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    void loadEntries();
  }, []);

  const categories = useMemo(() => groupAboutEntries(entries), [entries]);
  const selectedCategory = categories.find(
    (category) => category.id === newItem.category,
  );
  const activeCategoryData =
    categories.find((category) => category.id === activeCategory) ??
    categories[0];

  function toggleNewItemForm() {
    if (!showNewItem && categories[0]) {
      const firstGroup = categories[0].groups[0];
      setNewItem({
        ...emptyAboutItem,
        category: categories[0].id,
        group: firstGroup?.id ?? "",
      });
    }
    setShowNewItem((isOpen) => !isOpen);
  }

  function updateNewItem<K extends keyof NewAboutItem>(
    field: K,
    value: NewAboutItem[K],
  ) {
    setNewItem((current) => ({ ...current, [field]: value }));
  }

  function updateEntry(
    key: string,
    field: keyof AboutEntry,
    value: string | boolean,
  ) {
    setEntries((current) =>
      current.map((entry) =>
        entry.key === key ? { ...entry, [field]: value } : entry,
      ),
    );
  }

  return {
    categories,
    activeCategory: activeCategoryData?.id ?? "",
    activeCategoryData,
    selectedCategory,
    newItem,
    showNewItem,
    savingKey,
    message,
    isLoading,
    setActiveCategory,
    toggleNewItemForm,
    updateNewItem,
    updateEntry,
    saveEntry,
    createEntry,
    deleteEntry,
  };
}
