import HomeContent from "@/components/pages/HomeContent";

export const metadata = {
  title: "Raju Kumar Pal | Frontend Developer & UI Architect",
  description: "Official portfolio of Raju Kumar Pal. Specialized in React.js, Next.js, and high-performance web applications. Based in Gujarat, India.",
  keywords: ["Frontend Developer Portfolio", "React Developer India", "Next.js Expert", "UI/UX Developer", "Raju Kumar Pal Portfolio"],
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Raju Kumar Pal",
    "jobTitle": "Frontend Developer",
    "url": process.env.NEXT_PUBLIC_SITE_URL || "https://my-portfolio-web-lake-kappa.vercel.app",
    "sameAs": [
      "https://github.com/rajukrpal",
      "https://linkedin.com/in/rajukrpal"
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeContent />
    </>
  );
}
