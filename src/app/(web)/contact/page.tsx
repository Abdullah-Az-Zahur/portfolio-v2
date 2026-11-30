import ContactClient from "@/app/(web)/contact/_components/ContactClient";
import { Metadata } from "next";
import { profile } from "@/shared/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${profile.name} for software engineering, full-stack development, AI/ML research, collaboration, or project opportunities.`,
  keywords: [
    "Contact Md. Abdullah Az-Zahur",
    "Software Engineer",
    "Software Engineer Contact",
    "Hire a Developer",
    "Freelance Web Developer",
    "Frontend Developer Contact",
    "MERN Stack Developer Contact",
    "Portfolio Contact",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact | ${profile.name}`,
    description:
      "Contact Md. Abdullah Az-Zahur for collaboration, hiring opportunities, or freelance web development work.",
    url: `${profile.website}/contact`,
    siteName: `${profile.name} Portfolio`,
    type: "website",
    images: [
      {
        url: `${profile.website}${profile.portrait}`,
        width: 1200,
        height: 630,
        alt: `${profile.name} contact page preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${profile.name}`,
    description:
      "Send a message to Md. Abdullah Az-Zahur using the contact form on his portfolio.",
    images: [`${profile.website}${profile.portrait}`],
  },
};

const ContactPage = () => {
  return <ContactClient />;
};

export default ContactPage;
