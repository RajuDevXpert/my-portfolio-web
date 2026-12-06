import { getPortfolioSummary } from "@/lib/experience";

export const portfolioData = {
  name: "Raju Kumar Pal",
  title: "Frontend Developer (React.js & Next.js)",
  profileImage: "/profile.jpg",
  contact: {
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "919534388800",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "rajukumarpal95@gmail.com",
    address: "Surat, Gujarat, India",
    whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || "916209090900",
    googleMaps: "https://maps.app.goo.gl/uwW8JWfuq6j1ehtT7",
  },
  documents: {
    resume: "/resume.pdf",
    offerLetter: "/offer-letter.png",
  },
  socials: {
    portfolio: process.env.NEXT_PUBLIC_SITE_URL || "https://my-portfolio-web-lake-kappa.vercel.app",
    github: "https://github.com/rajukrpal",
    linkedin: "https://www.linkedin.com/in/rajudevxpert",
  },
  get summary() {
    return getPortfolioSummary();
  },
};
