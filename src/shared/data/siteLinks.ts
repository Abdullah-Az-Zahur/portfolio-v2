export const siteLinks = {
  home: "/",
  about: "/about",
  projects: "/project",
  contact: "/contact",
  github: "https://github.com/Abdullah-Az-Zahur",
  linkedin: "https://www.linkedin.com/in/abdullahzahur/",
  facebook: "https://www.facebook.com/abdullah.az.zahur",
  youtube: "https://www.youtube.com/@AzZahur",
  twitter: "https://x.com/abdullahazzahur",
  instagram: "https://www.instagram.com/abdullah.az.zahur/",
  resume:
    "https://drive.google.com/uc?export=download&id=1fuMYadVqT74gf7RX545ERff8RFl0BJYG",
  cv: "https://drive.google.com/uc?export=download&id=15_17rv6PbTe_A7zyhBmR2pwwCJXpjPBq",
} as const;

export const contactDetails = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "abdullah.az.zahur@gmail.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+880-1705697897",
} as const;

export const editableSiteLinkKeys = [
  "github",
  "linkedin",
  "facebook",
  "youtube",
  "twitter",
  "instagram",
  "resume",
  "cv",
  "email",
  "phone",
] as const;

export const urlSiteLinkKeys = [
  "github",
  "linkedin",
  "facebook",
  "youtube",
  "twitter",
  "instagram",
  "resume",
  "cv",
] as const;

export type EditableSiteLinkKey = (typeof editableSiteLinkKeys)[number];
export type PublicSiteLinks = {
  [Key in keyof typeof siteLinks | keyof typeof contactDetails]: string;
};
export type EditableSiteLinks = Pick<PublicSiteLinks, EditableSiteLinkKey>;

export const defaultPublicSiteLinks: PublicSiteLinks = {
  ...siteLinks,
  ...contactDetails,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isPublicSiteLinks(value: unknown): value is PublicSiteLinks {
  return (
    isRecord(value) &&
    Object.keys(defaultPublicSiteLinks).every(
      (key) => typeof value[key] === "string",
    )
  );
}

export function parseEditableSiteLinks(
  value: unknown,
): EditableSiteLinks | null {
  if (!isRecord(value)) return null;

  const links = {} as EditableSiteLinks;
  for (const key of editableSiteLinkKeys) {
    if (typeof value[key] !== "string") return null;
    links[key] = value[key];
  }
  return links;
}

export const aboutSidebarResources = [
  { label: "Resume", href: siteLinks.resume },
  { label: "CV", href: siteLinks.cv },
] as const;

export const socialLinks = {
  linkedin: siteLinks.linkedin,
  facebook: siteLinks.facebook,
  github: siteLinks.github,
  youtube: siteLinks.youtube,
  twitter: siteLinks.twitter,
  instagram: siteLinks.instagram,
} as const;
