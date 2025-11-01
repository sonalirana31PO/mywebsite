import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { resume } from "@/lib/resume-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${resume.person.name} - ${resume.person.role}`,
    template: `%s | ${resume.person.name}`,
  },
  description: resume.summary,
  keywords: [
    "Product Manager",
    "Requirement Engineer",
    "Automotive",
    "AUTOSAR",
    "Agile",
    "Hamburg",
    "Portfolio",
  ],
  authors: [{ name: resume.person.name, url: resume.person.linkedin }],
  creator: resume.person.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sonalirana.com",
    siteName: `${resume.person.name} Portfolio`,
    title: `${resume.person.name} - ${resume.person.role}`,
    description: resume.summary,
  },
  twitter: {
    card: "summary_large_image",
    title: `${resume.person.name} - ${resume.person.role}`,
    description: resume.summary,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex min-h-screen flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
