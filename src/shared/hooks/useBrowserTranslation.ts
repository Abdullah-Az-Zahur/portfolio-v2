"use client";

import { useEffect, useState } from "react";

type BrowserTranslation = {
  isActive: boolean;
  targetLanguage: string | null;
};

function getLanguage(value: string) {
  return value.trim().toLowerCase().split("-")[0] || null;
}

export function useBrowserTranslation() {
  const [translation, setTranslation] = useState<BrowserTranslation>({
    isActive: false,
    targetLanguage: null,
  });

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const originalLanguage = getLanguage(root.lang);

    const syncTranslationState = () => {
      const hasTranslationClass = [root, body].some((element) =>
        ["translated-ltr", "translated-rtl"].some((className) =>
          element.classList.contains(className),
        ),
      );
      const changedLanguage = [root.lang, body.lang]
        .map(getLanguage)
        .find((language) => language && language !== originalLanguage);
      const googleTranslateTarget = hasTranslationClass
        ? document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([a-z-]+)/i)?.[1]
        : undefined;
      const targetLanguage =
        changedLanguage ??
        (googleTranslateTarget ? getLanguage(googleTranslateTarget) : null);
      const nextTranslation = {
        isActive: hasTranslationClass || Boolean(changedLanguage),
        targetLanguage,
      };

      setTranslation((current) =>
        current.isActive === nextTranslation.isActive &&
        current.targetLanguage === nextTranslation.targetLanguage
          ? current
          : nextTranslation,
      );
    };

    const observer = new MutationObserver(syncTranslationState);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "lang"],
    });
    observer.observe(body, {
      attributes: true,
      attributeFilter: ["class", "lang"],
    });
    syncTranslationState();

    return () => observer.disconnect();
  }, []);

  return translation;
}
