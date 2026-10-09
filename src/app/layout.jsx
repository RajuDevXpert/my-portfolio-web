import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme-provider";
import { ToastProvider } from "@/components/common/ToastProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { AdSenseScript } from "@/components/common/AdSense";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-three-rosy-31.vercel.app"),
  title: {
    default: "Raju Kumar Pal | Senior MERN Stack Developer",
    template: "%s | Raju Kumar Pal",
  },
  description: "Senior MERN Stack Developer specializing in high-performance web applications, pixel-perfect UIs, and scalable digital solutions. Explore my journey and projects.",
  keywords: ["Raju Kumar Pal", "Senior MERN Stack Developer", "Frontend Expert", "React.js", "Next.js", "Web Development", "Surat Developer"],
  authors: [{ name: "Raju Kumar Pal" }],
  creator: "Raju Kumar Pal",
  openGraph: {
    title: "Raju Kumar Pal | Senior MERN Stack Developer",
    description: "Building the future of the web with React, Next.js, and modern tech. Check out my professional journey.",
    url: "/",
    siteName: "Raju Kumar Pal Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/profile.jpg",
        width: 400,
        height: 400,
        alt: "Raju Kumar Pal - Senior MERN Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Raju Kumar Pal | Senior MERN Stack Developer",
    description: "Building high-performance web applications with React & Next.js.",
    images: ["/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <AdSenseScript />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header />
          <main className="flex-1 pt-16">
            {children}
          </main>
          <Footer />
          <ToastProvider />
        </ThemeProvider>



      </body>
    </html>
  );
}
