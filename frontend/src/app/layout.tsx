import type { Metadata } from "next";
import { Geist, Geist_Mono, Gloock, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Polices du héros JIGI ; Geist reste la police du reste du site.
const gloock = Gloock({
  variable: "--font-gloock",
  weight: "400",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  weight: ["400", "500", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const googleCode = process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ATLAS | Agence digitale, boutique et freelances à Bamako, Mali",
    template: "%s | ATLAS",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "fr_FR",
    title: "ATLAS | Agence digitale, boutique et freelances à Bamako, Mali",
    description: SITE_DESCRIPTION,
    images: [{ url: "/logo.jpeg", alt: "Logo ATLAS" }],
  },
  twitter: {
    card: "summary",
    title: "ATLAS | Agence digitale à Bamako",
    description: SITE_DESCRIPTION,
  },
  verification: googleCode ? { google: googleCode } : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body
        className={
          geistSans.variable +
          " " +
          geistMono.variable +
          " " +
          gloock.variable +
          " " +
          hanken.variable +
          " antialiased"
        }
      >
        {children}
      </body>
    </html>
  );
}