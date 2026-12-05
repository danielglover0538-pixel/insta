
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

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
    default: "InstaDown - Instagram Video Downloader",
    template: "%s | InstaDown",
  },

  description:
    "InstaDown is a simple online Instagram video downloader. Paste a supported Instagram Reel or video link, preview the available video and download it as an MP4.",

  applicationName: "InstaDown",

  verification: {
    google: "io3KE8Ti1JUqsKxXXz6dysqmmLmfxaH2eWH17vgMX3Q",
  },

  keywords: [
    "Instagram video downloader",
    "Instagram Reel downloader",
    "download Instagram videos",
    "Instagram MP4 downloader",
    "InstaDown",
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "InstaDown - Instagram Video Downloader",
    description:
      "Retrieve, preview and download supported Instagram videos using a link.",
    siteName: "InstaDown",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary",
    title: "InstaDown - Instagram Video Downloader",
    description:
      "Retrieve, preview and download supported Instagram videos using a link.",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
