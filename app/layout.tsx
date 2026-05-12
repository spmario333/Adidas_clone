import type { Metadata } from "next";
import { Geist, Geist_Mono, Notable } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";



const notable = Notable({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-notable",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adidas Clone Page",
  description: "Study Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${notable.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased `}
    >
      <body className="font-[--font-notable] min-h-full flex flex-col ">
        <Navbar/>
        {children}
        <Footer/>
        </body>
    </html>
  );
}

