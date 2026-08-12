import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://avantehospitality.com"),
  title: {
    default: "Avante Hospitality | Global Field Technicians for Hospitality Technology",
    template: "%s | Avante Hospitality",
  },
  description:
    "Avante Hospitality provides skilled field technicians for hospitality technology, including WiFi installation, networking, and troubleshooting services worldwide.",
  keywords: [
    "hospitality technology services",
    "hospitality field technicians",
    "hotel WiFi installation",
    "hotel IT support",
    "hotel network installation",
    "wireless site survey",
    "hospitality technology deployment",
    "hospitality field services",
  ],
  authors: [{ name: "Avante Hospitality" }],
  creator: "Avante Hospitality",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://avantehospitality.com",
    siteName: "Avante Hospitality",
    title: "Avante Hospitality | Global Field Technicians for Hospitality Technology",
    description:
      "Skilled field technicians for hospitality technology. WiFi installation, networking, and troubleshooting services worldwide.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Avante Hospitality | Global Field Technicians for Hospitality Technology",
    description:
      "Skilled field technicians for hospitality technology. WiFi installation, networking, and troubleshooting services worldwide.",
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
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
