import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/common/ThemeProvider";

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
    template: "%s | WAVE ELECTROLING PVT. LTD.",
    default: "WAVE ELECTROLING PVT. LTD. | Industrial Engineering, Machine Vision & Automation",
  },
  description:
    "Engineering practical solutions for industrial and agricultural challenges. Specializing in machine vision, image processing, robotics, automation, electronics, automotive inspection, and agricultural technology in Baramati, Maharashtra, India.",
  keywords: [
    "Industrial Automation Company in Maharashtra",
    "Machine Vision Solutions India",
    "OCR Inspection Systems",
    "Automotive Inspection Systems",
    "Industrial Robotics Solutions",
    "PCB Design and Embedded Systems",
    "Agricultural Automation Solutions",
    "Sugarcane Bud Cutting Machine",
    "Drip Irrigation Inspection System",
    "Wave Electroling Baramati",
  ],
  authors: [{ name: "WAVE ELECTROLING PVT. LTD." }],
  creator: "WAVE ELECTROLING PVT. LTD.",
  metadataBase: new URL("https://waveelectroling.com"),
  openGraph: {
    title: "WAVE ELECTROLING PVT. LTD. | Industrial Automation & Machine Vision",
    description:
      "From machine vision and industrial automation to robotics, electronics and agricultural technology, we develop customized engineering solutions that solve real-world challenges.",
    url: "https://waveelectroling.com",
    siteName: "WAVE ELECTROLING PVT. LTD.",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "WAVE ELECTROLING PVT. LTD.",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/icon.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#F5F7FA] text-[#081529] dark:bg-[#081529] dark:text-white flex flex-col min-h-screen transition-colors duration-300 selection:bg-[#0066FF] selection:text-white`}
      >
        <ThemeProvider>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
