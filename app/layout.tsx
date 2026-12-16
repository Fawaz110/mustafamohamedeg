import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "./_Components/Footer";
import Navbar from "./_Components/Navbar";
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
  title: "Mustafa Mohamed - Software Engineer",
  description: "Software Engineer from Egypt, blending logic with culture. Building scalable SaaS, E-learning and FinTech platforms.",
  authors: [
    { name: "Mustafa Mohamed" }
  ],
  icons: [
    "./svgs/code-xml.svg"
  ],
  openGraph: {
    title: "Mustafa Mohamed - Software Engineer",
    description: "Software Engineer Bridging research depth with real-world industry solutions.",
    type: "website",
    url: "",
    images: ["./og-image.png"]
  },
  twitter: {
    title: "Mustafa Mohamed - Software Engineer",
    description: "Software Engineer Bridging research depth with real-world industry solutions.",
    card: "summary_large_image",
    creator: "@mustafamohamed",
    images: ["./og-image.png"]
  }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      dir="ltr"
    >
      <body className="">
        <Navbar />
        <div className="bg-console-2 max-md:py-20">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
