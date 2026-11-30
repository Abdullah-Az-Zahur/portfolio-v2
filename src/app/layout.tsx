import { Fira_Code } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import JsonLdScripts from "@/shared/seo/JsonLdScripts";
import ThemeProvider from "@/providers/ThemeProvider";
import NavigationProgress from "@/providers/NavigationProgress";

export { metadata } from "@/shared/seo/metadata";

const firaCode = Fira_Code({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fira-code",
  weight: ["400", "500", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${firaCode.variable} ${firaCode.className}`}
    >
      <head>
        <JsonLdScripts />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <ThemeProvider>
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
