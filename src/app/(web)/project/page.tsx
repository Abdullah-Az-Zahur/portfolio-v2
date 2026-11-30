import ProjectClient from "@/app/(web)/project/_components/ProjectClient";
import { Metadata } from "next";
import { profile } from "@/shared/data/profile";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore MERN stack, React, Next.js, full-stack, and frontend projects built by Md. Abdullah Az-Zahur.",
  keywords: [
    "Md. Abdullah Az-Zahur Projects",
    "Software Engineer Projects",
    "MERN Stack Projects",
    "React Projects",
    "Next.js Projects",
    "Portfolio Projects",
    "Web Development Projects",
    "Showcase Projects",
    "MERN Stack Portfolio",
    "Frontend Portfolio",
  ],
  alternates: {
    canonical: "/project",
  },
  openGraph: {
    title: `Projects | ${profile.name}`,
    description:
      "Browse the featured projects in Md. Abdullah Az-Zahur's software engineer portfolio, including MERN stack apps, front-end work, and older project showcases.",
    url: `${profile.website}/project`,
    siteName: `${profile.name} Portfolio`,
    type: "website",
    images: [
      {
        url: "https://abdullahzahur.vercel.app/assets/images/projects/portfolioV2.png",
        width: 1200,
        height: 630,
        alt: `${profile.name} projects portfolio showcase`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects | ${profile.name}`,
    description:
      "Discover the featured projects built by Md. Abdullah Az-Zahur.",
    images: [
      "https://abdullahzahur.vercel.app/assets/images/projects/portfolioV2.png",
    ],
  },
};

const ProjectPage = () => <ProjectClient />;

export default ProjectPage;
