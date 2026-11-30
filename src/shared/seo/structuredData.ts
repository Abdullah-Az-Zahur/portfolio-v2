import { siteLinks } from "@/shared/data/siteLinks";
import { profile } from "@/shared/data/profile";

export function getStructuredData() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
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
    sameAs: [siteLinks.linkedin, siteLinks.github, siteLinks.facebook],
    email: `mailto:${profile.email}`,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Personal Support & Collaboration",
      telephone: profile.phone,
      email: profile.email,
    },
    knowsAbout: [
      "Software Engineering",
      "MERN Stack",
      "React",
      "Next.js",
      "Node.js",
      "MongoDB",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Web Development",
      "Front-End Development",
      "Back-End Development",
      "Full Stack Development",
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Healthcare Research",
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${profile.name} Portfolio`,
    url: profile.website,
    author: {
      "@type": "Person",
      name: profile.name,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${profile.website}/project?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return [person, website];
}
