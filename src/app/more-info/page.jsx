import MoreInfoContent from "@/components/pages/MoreInfoContent";

export const metadata = {
  title: "My Professional Journey",
  description: "A detailed timeline of my professional evolution as a Frontend Developer (React.js & Next.js). Discover the story behind the code.",
  openGraph: {
    title: "The Story of Raju Kumar Pal | My Journey",
    description: "Explore the evolution, academic background, and professional milestones of a Frontend Developer (React.js & Next.js).",
    images: ["/profile.jpg"],
  },
};

export default function MoreInfoPage() {
  return <MoreInfoContent />;
}
