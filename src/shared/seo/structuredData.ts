import { siteLinks, socialLinks } from "@/shared/data/siteLinks";
import { profile } from "@/shared/data/profile";

export function getStructuredData() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${profile.website}/#person`,
    name: profile.name,
    alternateName: [...profile.alternateNames],
    url: profile.website,
    image: new URL(profile.portrait, profile.website).toString(),
    description: profile.description,
    jobTitle: profile.title,
    worksFor: {
      "@type": "Organization",
      name: "Freelance / Self-Employed",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mongla Port",
      addressRegion: "Khulna",
      addressCountry: "BD",
    },
    // সব সোশ্যাল লিংক (YouTube, X/Twitter, Instagram সহ) অটোমেটিক যুক্ত হবে
    sameAs: Object.values(socialLinks),
    email: `mailto:${profile.email}`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Personal Support & Collaboration",
      telephone: profile.phone,
      email: profile.email,
    },
    // profile.ts থেকে সব রোল ও স্কিল অটোমেটিক চলে আসবে
    knowsAbout: Array.from(
      new Set([...profile.roles, ...profile.skills, "Healthcare Research"]),
    ),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${profile.website}/#website`,
    name: `${profile.name} Portfolio`,
    url: profile.website,
    author: {
      "@id": `${profile.website}/#person`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${profile.website}${siteLinks.projects}?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return [person, website];
}
