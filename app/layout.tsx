import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://paar.ng"),
  title: "PAAR Nigeria | Import Clearance & Customs Document Processing with AI",
  description:
    "paar.ng helps Nigerian importers process PAAR, Form M, and other customs documents with AI-powered automation and licensed agents. Fast, secure, and stress-free clearance.",
  keywords: [
    "PAAR Nigeria",
    "customs clearance Nigeria",
    "import documents Nigeria",
    "Form M processing",
    "container clearing agents",
    "Nigerian importers",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "PAAR Nigeria | Import Clearance & Customs Document Processing with AI",
    description:
      "paar.ng helps Nigerian importers process PAAR, Form M, and other customs documents with AI-powered automation and licensed agents. Fast, secure, and stress-free clearance.",
    url: "https://paar.ng",
    siteName: "PAAR Nigeria",
    images: [
      { url: "/og", width: 1200, height: 630, alt: "PAAR Nigeria - Import Clearance & Customs Document Processing with AI" },
    ],
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PAAR Nigeria | Import Clearance & Customs Document Processing with AI",
    description:
      "paar.ng helps Nigerian importers process PAAR, Form M, and other customs documents with AI-powered automation and licensed agents. Fast, secure, and stress-free clearance.",
    images: ["/og"],
    creator: "@paar_ng",
  },
  icons: {
    icon: ["/favicon.svg", "/favicon.ico"],
    apple: "/apple-touch-icon.png",
  },
  category: "business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-white text-slate-800 antialiased`}>
        {children}
      </body>
    </html>
  );
}
