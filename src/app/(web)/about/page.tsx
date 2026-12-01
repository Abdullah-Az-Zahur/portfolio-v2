import { Metadata } from "next";
import { getPublicAboutContent } from "@/lib/about/getPublicAboutContent";
import AboutClient from "./_components/AboutClient";
import { profile } from "@/shared/data/profile";
import { siteLinks } from "@/shared/data/siteLinks";
import { createPageMetadata } from "@/shared/seo/metadata";

export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description: `Education, technical skills, software engineering experience, AI/ML research interests, certifications, and professional journey of ${profile.name}.`,
  path: siteLinks.about,
  type: "profile",
  imageAlt: `${profile.name} software engineer profile photo`,
  keywords: [
    `About ${profile.name}`,
    "MSc ICT",
    "Research",
    "Skills",
    "Experience",
    "Education",
    "Certificates",
    "Parkinson's Prediction",
    ...profile.skills,
  ],
});

const AboutPage = async () => {
  const content = await getPublicAboutContent();

  return (
    <AboutClient
      initialContent={content?.content ?? {}}
      initialResources={content?.resources ?? {}}
    />
  );
};

export default AboutPage;
