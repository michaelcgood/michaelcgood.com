import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, person } from "@/content/site";
import { graph, personLd, websiteLd } from "@/lib/jsonld";
import { feedAlternate, ogImages } from "@/lib/meta";

const serif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
});
const sans = Inter({ variable: "--font-inter", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"] });

const title = `${person.name} | AI Agent Authorization & Non-Human Identity Governance`;
const description =
  "Michael Good, Principal Architect at Vector Access Group: deterministic authorization for AI agents and non-human identities. Former U.S. Senate Senior IAM Architect.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${person.name}` },
  description,
  applicationName: person.name,
  authors: [{ name: person.name, url: `${SITE_URL}/` }],
  creator: person.name,
  publisher: person.name,
  alternates: {
    canonical: "/",
    types: { ...feedAlternate, "text/plain": [{ url: "/llms.txt", title: "llms.txt" }] },
  },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/`,
    siteName: person.name,
    locale: "en_US",
    type: "profile",
    images: ogImages("home"),
  },
  twitter: { card: "summary_large_image", title, description, images: ogImages("home") },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1012" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={graph(personLd(), websiteLd())} />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
