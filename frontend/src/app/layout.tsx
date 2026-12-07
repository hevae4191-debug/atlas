import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/platform/ThemeProvider";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const themeBootstrap = [
  "try {",
  "  var saved = localStorage.getItem('atlas-theme') || 'auto';",
  "  var valid = ['auto', 'dark', 'light'].indexOf(saved) !== -1;",
  "  var mode = valid ? saved : 'auto';",
  "  var dark = mode === 'dark' || (mode === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);",
  "  document.documentElement.dataset.theme = dark ? 'dark' : 'light';",
  "  document.documentElement.dataset.themeMode = mode;",
  "  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';",
  "} catch (e) {}",
].join("\\n");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ATLAS — Explore. Create. Connect.",
    template: "%s | ATLAS",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "fr_FR",
    title: "ATLAS — Explore. Create. Connect.",
    description: SITE_DESCRIPTION,
    images: [{ url: "/logo.jpeg", alt: "Logo ATLAS" }],
  },
  twitter: {
    card: "summary",
    title: "ATLAS — Explore. Create. Connect.",
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={geistSans.variable + " " + geistMono.variable + " antialiased"}>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
