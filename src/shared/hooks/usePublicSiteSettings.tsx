"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  defaultPublicSiteLinks,
  isPublicSiteLinks,
  type PublicSiteLinks,
} from "@/shared/data/siteLinks";

const PublicSiteSettingsContext = createContext<PublicSiteLinks | null>(null);

type PublicSiteSettingsProviderProps = {
  children: ReactNode;
};

export function PublicSiteSettingsProvider({
  children,
}: PublicSiteSettingsProviderProps) {
  const [settings, setSettings] = useState(defaultPublicSiteLinks);

  useEffect(() => {
    const controller = new AbortController();

    async function loadSettings() {
      try {
        const response = await fetch("/api/site-settings", {
          signal: controller.signal,
        });
        const data: unknown = await response.json();

        if (!response.ok) {
          throw new Error("Unable to load public site settings.");
        }
        if (!isPublicSiteLinks(data)) {
          throw new Error("The public site settings response is invalid.");
        }
        setSettings(data);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(
            "Unable to load public site settings; using source defaults.",
            error,
          );
        }
      }
    }

    void loadSettings();
    return () => controller.abort();
  }, []);

  return (
    <PublicSiteSettingsContext.Provider value={settings}>
      {children}
    </PublicSiteSettingsContext.Provider>
  );
}

export function usePublicSiteSettings(): PublicSiteLinks {
  const settings = useContext(PublicSiteSettingsContext);
  if (!settings) {
    throw new Error(
      "usePublicSiteSettings must be used within PublicSiteSettingsProvider.",
    );
  }
  return settings;
}
