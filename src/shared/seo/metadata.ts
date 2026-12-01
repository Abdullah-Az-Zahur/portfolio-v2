import type { Metadata } from "next";
import { profile } from "@/shared/data/profile";
import { siteLinks } from "@/shared/data/siteLinks";

export const metadata: Metadata = {
  title: {
    default: `${profile.name} | ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  metadataBase: new URL(profile.website),
  applicationName: `${profile.name} Portfolio`,
  description: profile.description,
  keywords: [
    profile.name,
    ...profile.alternateNames,
    ...profile.roles,
    "Bangladesh Software Engineer",
    ...profile.skills,
  ],
  authors: [{ name: profile.name, url: profile.website }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  classification: "Personal Portfolio & Software Development Showcase",
  alternates: {
    canonical: siteLinks.home,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "1VaxQ__HgPKaj01qhnKBi3Y-fhgBugMJHjeLmck9klQ",
  },
  icons: {
    icon: profile.icon,
    shortcut: profile.icon,
    apple: profile.icon,
  },
  manifest: "/manifest.json",
  openGraph: {
    title: `${profile.name} | ${profile.title}`,
    description: profile.description,
    url: profile.website,
    siteName: `${profile.name} Portfolio`,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: profile.portrait,
        width: 1200,
        height: 630,
        alt: `${profile.name} - ${profile.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.title}`,
    description: profile.description,
    images: [profile.portrait],
  },
};

type CreatePageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "profile" | "article";
  image?: string;
  imageAlt?: string;
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
  image = profile.portrait,
  imageAlt,
}: CreatePageMetadataOptions): Metadata {
  const fullTitle = `${title} | ${profile.name}`;
  const resolvedAlt = imageAlt ?? `${fullTitle} preview`;

  return {
    title,
    description,
    keywords: Array.from(
      new Set([profile.name, ...profile.roles, ...keywords]),
    ),
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: `${profile.name} Portfolio`,
      type,
      locale: "en_US",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: resolvedAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
