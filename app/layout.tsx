import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ContactDial from "./components/ContactDial";
import BackToTop from "./components/BackToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://stepnova.in'),
  title: "Stepnova Pvt Ltd | Premium Hotels, Education & Healthcare | Bhilwara & Jaipur",
  description: "Stepnova Pvt Ltd builds and operates premium hotels, leading educational institutions, and advanced healthcare facilities across Bhilwara and Jaipur, Rajasthan.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
  },
  openGraph: {
    title: "Stepnova Pvt Ltd — Bhilwara & Jaipur",
    description: "Premium hotels, quality education, and advanced healthcare institutions in Rajasthan. Excellence rooted in Bhilwara and Jaipur.",
    images: [{ url: "/og-image.jpg" }],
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
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8F5F0] text-[#0F172A]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ContactDial />
        <BackToTop />
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
