"use client";

import { useEffect, useRef, useState } from "react";
import { uncheckedSkill } from "@/store/features/projects/projectsSlice";
import { removeTab, setActiveTab } from "@/store/features/tabs/tabsSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { usePathname } from "next/navigation";
import { FiX as CloseIcon } from "react-icons/fi";

const PROJECT_SKILL_TAB_PREFIX = "project-skill:";

const TabBar = () => {
  const { tabs, activeTab } = useAppSelector((state) => state.tabs);
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const scrollContainerRef = useRef<HTMLElementTagNameMap["nav"]>(null);
  const [hasOverflow, setHasOverflow] = useState(false);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const updateOverflow = () => {
      setHasOverflow(container.scrollWidth > container.clientWidth + 1);
    };

    updateOverflow();
    const resizeObserver = new ResizeObserver(updateOverflow);
    resizeObserver.observe(container);

    return () => resizeObserver.disconnect();
  }, [tabs]);

  // হোম পেজ হলে TabBar রেন্ডার হবে না
  if (pathname === "/") {
    return null;
  }

  // ট্যাব খালি থাকলেও রেন্ডার বাদ যাবে
  if (!tabs || tabs.length === 0) {
    return null;
  }

  return (
    /* hidden md:block দিয়ে মোবাইলে হাইড এবং ডেক্সটপে শো করা হয়েছে */
    <nav
      className={`tabbar-scroll-container sticky top-0 z-30 hidden w-full shrink-0 overflow-x-auto overflow-y-hidden border-b border-(--app-border-color) bg-[#011627] light:border-[#cbd6e3] light:bg-[#eef3f8] md:block ${
        hasOverflow ? "h-12" : "h-10"
      }`}
      aria-label="Open page tabs"
      tabIndex={0}
      ref={scrollContainerRef}
    >
      <ul className="m-0 flex h-full w-max list-none items-start p-0">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <li
              key={tab.id}
              className={`group relative flex h-10 shrink-0 items-center border-r border-(--app-border-color) transition-colors duration-180 light:border-[#cbd6e3] ${
                isActive
                  ? "bg-[#1e1e1e] text-white light:bg-[#dce7f0] light:text-[#0f172a] light:font-semibold"
                  : "text-[#607b96] hover:bg-[#1e1e1e]/60 hover:text-[#e5e9f0] light:text-[#52657d] light:hover:bg-[#172337]/10 light:hover:text-[#172337]"
              }`}
            >
              <button
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => dispatch(setActiveTab(tab.id))}
                className="flex h-full items-center px-4 text-start focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300"
              >
                <span className="whitespace-nowrap text-sm font-medium">
                  {tab.title}
                </span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (tab.id.startsWith(PROJECT_SKILL_TAB_PREFIX)) {
                    const skillName = tab.id.replace(
                      PROJECT_SKILL_TAB_PREFIX,
                      "",
                    );
                    dispatch(uncheckedSkill(skillName));
                  }
                  dispatch(removeTab(tab.id));
                }}
                className={`mr-2 rounded p-0.5 text-[#607b96] transition-all duration-150 hover:bg-[#374151] hover:text-white focus-visible:opacity-100 focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-cyan-300 light:text-[#52657d] light:hover:bg-[#cbd6e3] light:hover:text-[#0f172a] ${
                  isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
                aria-label={`Close ${tab.title} tab`}
              >
                <CloseIcon aria-hidden="true" size={14} />
              </button>

              {/* অ্যাক্টিভ ইনডিকেটর বার */}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-0.5 w-full bg-orange-400 light:bg-blue-600"
                />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default TabBar;
