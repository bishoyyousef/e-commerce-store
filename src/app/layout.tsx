// "use client";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ReduxProvider from "@/data/store/ReduxProvider" 
import Navbar from "@/components/NavBar/NavBar";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

function siteUrl(): URL {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL);
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL("http://localhost:3000");
}

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: {
    default: "E-Commerce Store",
    template: "%s | E-Commerce Store",
  },
  description:
    "Browse products, manage cart and favorites, and sign in as a customer or admin. Built with Next.js, Redux, and Tailwind CSS.",
  openGraph: {
    title: "E-Commerce Store",
    description:
      "Modern e-commerce demo with product catalog, cart, favorites, and role-based features.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ReduxProvider>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <div className="container mx-auto max-w-7xl">
            <Navbar />
          </div>
           
          {children}
        </body>
      </ReduxProvider>
    </html>
  );
}
