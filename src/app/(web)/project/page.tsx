import ProjectClient from "@/app/(web)/project/_components/ProjectClient";
import { Metadata } from "next";
import { profile } from "@/shared/data/profile";
import { siteLinks } from "@/shared/data/siteLinks";
import { createPageMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description: `Explore MERN stack, React, Next.js, full-stack, and frontend projects built by ${profile.name}.`,
  path: siteLinks.projects,
  type: "website",
  imageAlt: `${profile.name} projects portfolio showcase`,
  keywords: [
    `${profile.name} Projects`,
    "Software Engineer Projects",
    "MERN Stack Projects",
    "React Projects",
    "Next.js Projects",
    "Portfolio Projects",
    "Web Development Projects",
    "Showcase Projects",
    "MERN Stack Portfolio",
    "Frontend Portfolio",
    ...profile.skills,
  ],
});

const ProjectPage = () => <ProjectClient />;

export default ProjectPage;
