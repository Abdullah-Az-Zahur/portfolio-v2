import { Metadata } from "next";
import { getPublicAboutContent } from "@/lib/about/getPublicAboutContent";
import AboutClient from "./_components/AboutClient";
import { profile } from "@/shared/data/profile";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About",
  description:
    "Education, technical skills, software engineering experience, AI/ML research interests, certifications, and professional journey of Md. Abdullah Az-Zahur.",
  keywords: [
    "About Md. Abdullah Az-Zahur",
    "Software Engineer",
    "Web Developer",
    "MERN Stack Developer",
    "Full Stack Developer",
    "Software Engineering",
    "AI/ML",
    "MSc ICT",
    "Research",
    "Skills",
    "Experience",
    "Education",
    "Certificates",
    "Parkinson's Prediction",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About | ${profile.name}`,
    description:
      "Read about Md. Abdullah Az-Zahur's background, skills, experience, education, research, and interests as a software engineer.",
    url: `${profile.website}/about`,
    siteName: `${profile.name} Portfolio`,
    type: "profile",
    images: [
      {
        url: `${profile.website}${profile.portrait}`,
        width: 1200,
        height: 630,
        alt: `${profile.name} software engineer profile photo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `About | ${profile.name}`,
    description:
      "Learn about Md. Abdullah Az-Zahur's skills, education, research, and software engineering journey.",
    images: [`${profile.website}${profile.portrait}`],
  },
};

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
