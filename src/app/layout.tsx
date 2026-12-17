import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"], weight: ["600", "700", "800"] });
const body = Geist({ variable: "--font-body", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

const description =
  "Neil Gualiza builds web apps, admin dashboards and AI receptionists for small businesses and schools in Cebu and beyond.";

export const metadata: Metadata = {
  metadataBase: new URL("https://neil-gualiza.vercel.app"),
  alternates: { canonical: "/" },
  title: "Neil Gualiza · Full-stack web developer",
  description,
  openGraph: {
    title: "Neil Gualiza · Full-stack web developer",
    description,
    images: ["/me.jpeg"],
    type: "website",
  },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = { themeColor: "#f6f4ef" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
