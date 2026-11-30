"use client";

import { usePathname } from "next/navigation";
import DesktopNavigation from "./components/DesktopNavigation";
import MobileNavigation from "./components/MobileNavigation";
import NavbarBrand from "./components/NavbarBrand";
import { useNavbarNavigation } from "./hooks/useNavbarNavigation";

const NavBar = () => {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const navigation = useNavbarNavigation(pathname);

  const headerClassName = isHomePage
    ? "relative z-40 h-14 w-full border-b border-(--app-border-color) bg-[#011627] text-[#607b96] transition-colors duration-200 light:border-[#cbd6e3] light:bg-[#eef3f8] light:text-[#314158] md:bg-linear-to-r md:from-[#06111f]/90 md:via-[#0b1b2e]/80 md:to-[#06111f]/90 md:backdrop-blur-xl light:md:bg-linear-to-r light:md:from-[#eef3f8]/95 light:md:via-[#e2ebf4]/90 light:md:to-[#eef3f8]/95"
    : "relative z-40 h-14 w-full border-b border-(--app-border-color) bg-[#011627] text-[#607b96] transition-colors duration-200 light:border-[#cbd6e3] light:bg-[#eef3f8] light:text-[#314158]";

  return (
    <header className={headerClassName}>
      <div className="mx-auto flex h-full items-center justify-between">
        <NavbarBrand pathname={pathname} />
        <DesktopNavigation
          pathname={pathname}
          pendingHref={navigation.visiblePendingHref}
          onNavigate={navigation.handleNavClick}
        />
        <MobileNavigation
          pathname={pathname}
          isOpen={navigation.isOpen}
          onToggle={navigation.toggleMobileMenu}
          onClose={navigation.closeMobileMenu}
        />
      </div>
    </header>
  );
};

export default NavBar;
