"use client";

import DesktopAboutSidebar from "./AboutMeSidebar/components/DesktopAboutSidebar";
import MobileAboutSidebar from "./AboutMeSidebar/components/MobileAboutSidebar";
import { useAboutSidebar } from "./AboutMeSidebar/hooks/useAboutSidebar";

export default function AboutMeSidebar() {
  const sidebar = useAboutSidebar();

  return (
    <>
      <MobileAboutSidebar
        categories={sidebar.categories}
        expandedCategoryId={sidebar.mobileExpandedCategoryId}
        expandedDropdowns={sidebar.expandedDropdowns}
        isItemActive={sidebar.isItemActive}
        onToggleCategory={sidebar.handleMobileCategoryToggle}
        onToggleDropdown={sidebar.toggleDropdown}
        onSelectItem={sidebar.handleSidebarItemClick}
      />
      <DesktopAboutSidebar
        categories={sidebar.categories}
        activeCategory={sidebar.activeCategory}
        expandedDropdowns={sidebar.expandedDropdowns}
        isItemActive={sidebar.isItemActive}
        onSwitchCategory={sidebar.handleCategorySwitch}
        onToggleDropdown={sidebar.toggleDropdown}
        onSelectItem={sidebar.handleSidebarItemClick}
      />
    </>
  );
}
