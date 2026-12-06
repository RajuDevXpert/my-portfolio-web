import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme-provider";
import { ToastProvider } from "@/components/common/ToastProvider";
import { AdSenseScript } from "@/components/common/AdSense";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://my-portfolio-web-lake-kappa.vercel.app"),
  title: {
    default: "Raju Kumar Pal | Frontend Developer (React.js & Next.js)",
    template: "%s | Raju Kumar Pal",
  },
  description: "Frontend Developer specializing in React.js, Next.js, high-performance web applications, pixel-perfect UIs, and multi-role admin dashboards. Explore my journey and projects.",
  keywords: ["Raju Kumar Pal", "Frontend Developer", "React.js Developer", "Next.js Developer", "Web Development", "Surat Developer"],
  authors: [{ name: "Raju Kumar Pal" }],
  creator: "Raju Kumar Pal",
  openGraph: {
    title: "Raju Kumar Pal | Frontend Developer (React.js & Next.js)",
    description: "Building high-performance web applications with React.js, Next.js, and modern tech. Check out my professional journey.",
    url: "/",
    siteName: "Raju Kumar Pal Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/profile.jpg",
        width: 400,
        height: 400,
        alt: "Raju Kumar Pal - Frontend Developer (React.js & Next.js)",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Raju Kumar Pal | Frontend Developer (React.js & Next.js)",
    description: "Building high-performance web applications with React.js & Next.js.",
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
    <html lang="en" suppressHydrationWarning>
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
          <main className="flex-1 pt-14 sm:pt-16">
            {children}
          </main>
          <Footer />
          <ToastProvider />
        </ThemeProvider>
        <AdSenseScript />
      </body>
    </html>
  );
}
