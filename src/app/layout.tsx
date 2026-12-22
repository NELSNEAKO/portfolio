import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"], weight: ["600", "700", "800"] });
const body = Geist({ variable: "--font-body", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

const SITE = "https://neil-gualiza.vercel.app";
const title = "Neil Gualiza · Full-stack and SEO developer in Cebu";
const description =
  "Neil Gualiza is a full-stack and SEO developer from Cebu, Philippines, building web apps, admin dashboards and AI receptionists for small businesses and schools.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  alternates: { canonical: "/" },
  title,
  description,
  applicationName: "Neil Gualiza Portfolio",
  authors: [{ name: "Neil Gualiza", url: SITE }],
  creator: "Neil Gualiza",
  keywords: [
    "Neil Gualiza", "web developer Cebu", "full-stack developer Philippines", "SEO developer Cebu",
    "Vue developer", "Next.js developer", "AI receptionist", "capstone system developer",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "profile",
    url: SITE,
    siteName: "Neil Gualiza",
    locale: "en_PH",
    title,
    description,
    images: [{ url: "/neil-gualiza.jpg", width: 640, height: 640, alt: "Neil Gualiza" }],
  },
  twitter: { card: "summary", title, description, images: ["/neil-gualiza.jpg"] },
  icons: { icon: "/favicon.ico" },
  formatDetection: { telephone: false },
};

// Structured data so Google understands who this site is about.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Neil Gualiza",
      inLanguage: "en",
      publisher: { "@id": `${SITE}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE}/#profile`,
      url: SITE,
      name: title,
      isPartOf: { "@id": `${SITE}/#website` },
      mainEntity: { "@id": `${SITE}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: "Neil Gualiza",
      url: SITE,
      image: `${SITE}/neil-gualiza.jpg`,
      jobTitle: "SEO Developer",
      worksFor: { "@type": "Organization", name: "Proweaver" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "Talisay City College" },
      address: { "@type": "PostalAddress", addressLocality: "Talisay City", addressRegion: "Cebu", addressCountry: "PH" },
      knowsAbout: ["Web development", "Vue.js", "Next.js", "Node.js", "MongoDB", "SEO", "Schema markup", "AI assistants"],
      sameAs: ["https://github.com/NELSNEAKO", "https://www.facebook.com/neil.traya.1"],
    },
  ],
};

export const viewport: Viewport = { themeColor: "#f6f4ef" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
