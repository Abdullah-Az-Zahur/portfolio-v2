"use client";

import { useEffect, useRef, useState } from "react";

export function useNavbarNavigation(pathname: string) {
  const [isOpen, setIsOpen] = useState(false);
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const pendingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!pendingHref) return;

    if (pendingTimerRef.current) clearTimeout(pendingTimerRef.current);
    pendingTimerRef.current = setTimeout(() => setPendingHref(null), 3000);

    return () => {
      if (pendingTimerRef.current) clearTimeout(pendingTimerRef.current);
    };
  }, [pendingHref]);

  const handleNavClick = (href: string) => {
    if (href !== pathname) setPendingHref(href);
  };

  return {
    isOpen,
    visiblePendingHref:
      pendingHref && pendingHref !== pathname ? pendingHref : null,
    toggleMobileMenu: () => setIsOpen((open) => !open),
    closeMobileMenu: () => setIsOpen(false),
    handleNavClick,
  };
}
