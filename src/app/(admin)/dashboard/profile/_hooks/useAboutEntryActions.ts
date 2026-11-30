"use client";

import { Dispatch, FormEvent, SetStateAction, useState } from "react";
import type { AboutEntry, NewAboutItem } from "../_types";
import { isSafeResourceUrl } from "@/shared/utils/resourceUrl";
import {
  createAboutEntry,
  deleteAboutEntry,
  saveAboutEntry,
} from "../_services/aboutProfileApi";
import { emptyAboutItem } from "../_utils/aboutProfileData";

type UseAboutEntryActionsProps = {
  newItem: NewAboutItem;
  setEntries: Dispatch<SetStateAction<AboutEntry[]>>;
  setNewItem: Dispatch<SetStateAction<NewAboutItem>>;
  setShowNewItem: Dispatch<SetStateAction<boolean>>;
  setMessage: Dispatch<SetStateAction<string>>;
};

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Unable to reach the About content API.";
}

export function useAboutEntryActions({
  newItem,
  setEntries,
  setNewItem,
  setShowNewItem,
  setMessage,
}: UseAboutEntryActionsProps) {
  const [savingKey, setSavingKey] = useState<string | null>(null);

  async function saveEntry(entry: AboutEntry) {
    if (!isSafeResourceUrl(entry.resourceUrl ?? "")) {
      setMessage("Resource URL must be a valid HTTPS URL.");
      return;
    }

    setSavingKey(entry.key);
    setMessage("");
    try {
      const savedEntry = await saveAboutEntry(entry);
      setEntries((current) =>
        current.map((item) => (item.key === entry.key ? savedEntry : item)),
      );
      setMessage(`${entry.label} saved.`);
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setSavingKey(null);
    }
  }

  async function createEntry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isSafeResourceUrl(newItem.resourceUrl ?? "")) {
      setMessage("Resource URL must be a valid HTTPS URL.");
      return;
    }

    setSavingKey("new");
    setMessage("");
    try {
      const createdEntry = await createAboutEntry(newItem);
      setEntries((current) => [...current, createdEntry]);
      setNewItem(emptyAboutItem);
      setShowNewItem(false);
      setMessage(`${createdEntry.label} added.`);
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setSavingKey(null);
    }
  }

  async function deleteEntry(key: string) {
    if (!window.confirm("Delete this About item?")) return;
    setMessage("");

    try {
      await deleteAboutEntry(key);
      setEntries((current) => current.filter((entry) => entry.key !== key));
      setMessage("About item deleted.");
    } catch (error) {
      setMessage(getErrorMessage(error));
    }
  }

  return { savingKey, saveEntry, createEntry, deleteEntry };
}
