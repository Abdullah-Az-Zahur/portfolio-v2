import type { Metadata } from "next";
import { profile } from "@/shared/data/profile";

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
    profile.title,
    "AI/ML Researcher",
    "Deep Learning",
    "MERN Stack Developer",
    "Full-Stack Developer",
    "Next.js Developer",
    "Bangladesh Software Engineer",
    ...profile.skills,
  ],
  authors: [{ name: profile.name, url: profile.website }],
  creator: profile.name,
  publisher: profile.name,
  category: "technology",
  classification: "Personal Portfolio & Software Development Showcase",
  alternates: {
    canonical: "/",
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
        alt: `${profile.name} software engineer portfolio preview`,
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
