export const portfolioData = {
  name: "Raju Kumar Pal",
  title: "Frontend / Web Developer",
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
    portfolio: process.env.NEXT_PUBLIC_SITE_URL || "https://raju-kumar-pal.vercel.app",
    github: "https://github.com/rajukrpal",
    linkedin: "https://www.linkedin.com/in/rajudevxpert", 
  },
  summary:
    "Frontend / Web Developer with 1.5+ years of hands-on experience in building responsive and high-performance web applications. Strong expertise in React.js, Next.js, JavaScript, TypeScript, and Tailwind CSS, along with solid experience in API integration, UI optimization, and bug fixing. Proven ability to work on real production projects and deliver clean, scalable, and user-friendly interfaces.",
};
