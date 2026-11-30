"use client";

import { useState } from "react";
import {
  contactLinkItems,
  socialLinkItems,
} from "@/shared/data/contactSidebar";
import { usePublicSiteSettings } from "@/shared/hooks/usePublicSiteSettings";
import ContactSidebarSection from "./ContactSidebarSection";

const ContactSidebar = () => {
  const settings = usePublicSiteSettings();
  const [expandedDropdowns, setExpandedDropdowns] = useState<Set<string>>(
    () => new Set(["contact"]),
  );

  const toggleDropdown = (title: string) => {
    setExpandedDropdowns((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(title)) {
        newSet.delete(title);
      } else {
        newSet.add(title);
      }
      return newSet;
    });
  };

  const isDropdownExpanded = (title: string): boolean => {
    return expandedDropdowns.has(title);
  };

  const socialHrefMap = {
    facebookUrl: settings.facebook,
    linkedinUrl: settings.linkedin,
    youtubeUrl: settings.youtube,
    twitterUrl: settings.twitter,
    instagramUrl: settings.instagram,
  } as const;

  return (
    <>
      <ContactSidebarSection
        id="contact-links"
        title="Contact"
        expanded={isDropdownExpanded("contact")}
        onToggle={() => toggleDropdown("contact")}
      >
        {contactLinkItems.map((item) => {
          const Icon = item.icon;
          const value =
            item.href === "contactEmail" ? settings.email : settings.phone;
          const href = item.transformHref ? item.transformHref(value) : value;

          return (
            <li key={item.label} className={item.itemClassName}>
              <Icon aria-hidden="true" className={item.iconClassName} />
              <a href={href} className={item.linkClassName}>
                {value}
              </a>
            </li>
          );
        })}
      </ContactSidebarSection>

      <ContactSidebarSection
        id="social-links"
        title="find-me-also-in"
        expanded={isDropdownExpanded("find-me-also-in")}
        onToggle={() => toggleDropdown("find-me-also-in")}
      >
        {socialLinkItems.map((item) => {
          const Icon = item.icon;

          return (
            <li key={item.label} className={item.itemClassName}>
              <Icon aria-hidden="true" className={item.iconClassName} />
              <a
                href={socialHrefMap[item.href]}
                target={item.target}
                rel={item.rel}
                className={item.linkClassName}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ContactSidebarSection>
    </>
  );
};

export default ContactSidebar;
