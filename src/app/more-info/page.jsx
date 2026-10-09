import dynamic from "next/dynamic";
import { PageLoader } from "@/components/common/Loader";

const MoreInfoContent = dynamic(() => import("@/components/pages/MoreInfoContent"), {
  loading: () => <PageLoader />,
});

export const metadata = {
  title: "My Professional Journey",
  description: "A detailed timeline of my professional evolution as a Senior MERN Stack Developer. Discover the story behind the code.",
  openGraph: {
    title: "The Story of Raju Kumar Pal | My Journey",
    description: "Explore the evolution, academic background, and professional milestones of a Senior MERN Stack Developer.",
    images: ["/profile.jpg"],
  },
};

export default function MoreInfoPage() {
  return <MoreInfoContent />;
}
