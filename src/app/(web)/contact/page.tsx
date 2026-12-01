import ContactClient from "@/app/(web)/contact/_components/ContactClient";
import { Metadata } from "next";
import { profile } from "@/shared/data/profile";
import { siteLinks } from "@/shared/data/siteLinks";
import { createPageMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description: `Contact ${profile.name} for software engineering, full-stack development, AI/ML research, collaboration, or project opportunities.`,
  path: siteLinks.contact,
  type: "website",
  imageAlt: `${profile.name} contact page preview`,
  keywords: [
    `Contact ${profile.name}`,
    "Software Engineer Contact",
    "Hire a Developer",
    "Freelance Web Developer",
    "Frontend Developer Contact",
    "MERN Stack Developer Contact",
    "Portfolio Contact",
  ],
});

const ContactPage = () => {
  return <ContactClient />;
};

export default ContactPage;
