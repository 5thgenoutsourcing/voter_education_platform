import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Elimu — Voter Education Platform | Kenya 2027",
    template: "%s | Elimu",
  },
  description:
    "Your comprehensive guide to Kenya's 2027 General Election. Learn about your constitutional rights, electoral positions, candidates, polling stations, and the voting process.",
  keywords: [
    "Kenya elections 2027",
    "voter education",
    "IEBC",
    "Kenyan constitution",
    "voting guide",
    "polling station",
    "electoral positions Kenya",
  ],
  authors: [{ name: "Elimu Voter Education" }],
  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName: "Elimu — Voter Education Platform",
    title: "Elimu — Voter Education Platform | Kenya 2027",
    description:
      "Your comprehensive guide to Kenya's 2027 General Election. Learn, explore, and vote informed.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elimu — Voter Education Platform",
    description:
      "Your comprehensive guide to Kenya's 2027 General Election.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <Providers>
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster position="bottom-right" theme="dark" />
        </Providers>
      </body>
    </html>
  );
}
