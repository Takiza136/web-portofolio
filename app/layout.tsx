import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/caveat";
import { PROFILE, SITE_URL } from "./data/portfolio";
import "./globals.css";

const siteTitle = `${PROFILE.name} — Software Developer`;
const siteDescription =
  "Portfolio of Taqiyuddin Dzaky (Takiza) — final-year Information Systems student at Universitas Riau and software developer building clean web apps, AI developer tools, and applied ML systems.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteTitle,
    template: `%s · ${PROFILE.name}`,
  },
  description: siteDescription,
  keywords: [
    "Taqiyuddin Dzaky",
    "Takiza",
    "Software Developer",
    "Web Developer",
    "Next.js",
    "TypeScript",
    "React",
    "Machine Learning",
    "Information Systems",
    "Sistem Informasi",
    "Pekanbaru",
    "Universitas Riau",
    "Portfolio",
  ],
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: PROFILE.name,
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: siteTitle,
      description: siteDescription,
      inLanguage: ["en", "id"],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      alternateName: PROFILE.handle,
      url: SITE_URL,
      email: `mailto:${PROFILE.email}`,
      jobTitle: "Software Developer",
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universitas Riau",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pekanbaru",
        addressRegion: "Riau",
        addressCountry: "ID",
      },
      sameAs: [PROFILE.github, PROFILE.linkedin],
    },
  ],
};

const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('webporto-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white text-neutral-950 dark:bg-[#0A0A0A] dark:text-neutral-100 antialiased selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-neutral-950">
        {children}
      </body>
    </html>
  );
}
