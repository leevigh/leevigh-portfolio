import type { Metadata } from "next";
import { Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
  weight: ["400", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "LEVI • Creative Engineer",
  description:
    "Building high-performance UI architecture and scalable digital infrastructure through Next.js and TypeScript.",
  keywords: [
    "Levi",
    "Creative Engineer",
    "Frontend Architect",
    "Next.js",
    "TypeScript",
    "Distributed Systems",
    "UI Architecture",
  ],
  authors: [{ name: "Levi" }],
  creator: "Levi",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "LEVI • Creative Engineer",
    description:
      "Building high-performance UI architecture and scalable digital infrastructure through Next.js and TypeScript.",
  },
  twitter: {
    card: "summary_large_image",
    title: "LEVI • Creative Engineer",
    description:
      "Building high-performance UI architecture and scalable digital infrastructure through Next.js and TypeScript.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${hankenGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth dark`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-background font-body-md overflow-x-hidden selection:bg-secondary selection:text-on-secondary">
        {children}
      </body>
    </html>
  );
}
