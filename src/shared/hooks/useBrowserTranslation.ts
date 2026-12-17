"use client";

import { useEffect, useRef, useState } from "react";

export function useBrowserTranslation() {
  const [isTranslationActive, setIsTranslationActive] = useState(false);
  const translationActiveRef = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const originalLanguage = root.lang.toLowerCase();

    const syncTranslationState = () => {
      const hasTranslationClass = [root, body].some(
        (element) =>
          element.classList.contains("translated-ltr") ||
          element.classList.contains("translated-rtl"),
      );
      const currentLanguage = root.lang.toLowerCase();
      const isTranslated =
        hasTranslationClass ||
        Boolean(
          originalLanguage &&
          currentLanguage &&
          currentLanguage !== originalLanguage,
        );

      if (translationActiveRef.current !== isTranslated) {
        translationActiveRef.current = isTranslated;
        setIsTranslationActive(isTranslated);
      }
    };

    const observer = new MutationObserver(syncTranslationState);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "lang"],
    });
    observer.observe(body, {
      attributes: true,
      attributeFilter: ["class"],
    });
    syncTranslationState();

    return () => observer.disconnect();
  }, []);

  return { isTranslationActive, translationActiveRef };
}
