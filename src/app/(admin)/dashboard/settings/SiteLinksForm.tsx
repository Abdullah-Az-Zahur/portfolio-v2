"use client";

import { FormEvent, useEffect, useState } from "react";
import { FiSave } from "react-icons/fi";
import {
  parseEditableSiteLinks,
  type EditableSiteLinks,
} from "@/shared/data/siteLinks";
import SiteLinkFields from "./_components/SiteLinkFields";

function getResponseMessage(value: unknown, fallback: string) {
  if (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    "message" in value &&
    typeof value.message === "string"
  ) {
    return value.message;
  }
  return fallback;
}

function getErrorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export default function SiteLinksForm() {
  const [values, setValues] = useState<EditableSiteLinks | null>(null);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadSettings() {
      try {
        const response = await fetch("/api/dashboard/settings/site-links", {
          signal: controller.signal,
        });
        const data: unknown = await response.json();
        if (!response.ok) {
          throw new Error(
            getResponseMessage(data, "Unable to load site settings."),
          );
        }

        const links = parseEditableSiteLinks(data);
        if (!links) {
          throw new Error("The server returned invalid site settings.");
        }
        setValues(links);
      } catch (error) {
        if (!controller.signal.aborted) {
          setMessage(getErrorMessage(error, "Unable to load site settings."));
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadSettings();
    return () => controller.abort();
  }, []);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!values) return;

    setSaving(true);
    setMessage("");
    try {
      const response = await fetch("/api/dashboard/settings/site-links", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data: unknown = await response.json();
      if (!response.ok) {
        throw new Error(
          getResponseMessage(data, "Unable to save site settings."),
        );
      }

      const savedLinks = parseEditableSiteLinks(data);
      if (!savedLinks) {
        throw new Error("The server returned invalid site settings.");
      }
      setValues(savedLinks);
      setMessage("Site links updated successfully.");
    } catch (error) {
      setMessage(getErrorMessage(error, "Unable to save settings."));
    } finally {
      setSaving(false);
    }
  }

  function updateField(key: keyof EditableSiteLinks, value: string) {
    setValues((current) => (current ? { ...current, [key]: value } : current));
  }

  return (
    <form
      onSubmit={save}
      aria-busy={loading || saving}
      className="rounded-3xl border border-white/10 bg-white/5 p-6"
    >
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">
          Portfolio links
        </p>
        <h2 className="mt-2 text-xl font-semibold text-white">
          Social and contact settings
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Update these values here instead of changing source code.
        </p>
      </div>

      <SiteLinkFields
        values={values}
        disabled={loading || saving || !values}
        onChange={updateField}
      />

      <div className="mt-6 flex items-center gap-4">
        <button
          type="submit"
          disabled={loading || saving || !values}
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <FiSave aria-hidden="true" />
          {loading ? "Loading..." : saving ? "Saving..." : "Save changes"}
        </button>
        {message && (
          <p
            role="status"
            aria-live="polite"
            className="text-sm text-slate-300"
          >
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
