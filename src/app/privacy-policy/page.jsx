import dynamic from "next/dynamic";
import { PageLoader } from "@/components/common/Loader";

const PrivacyContent = dynamic(() => import("@/components/pages/PrivacyContent"), {
  loading: () => <PageLoader />,
});

export const metadata = {
  title: "Privacy Policy | Your Data Security",
  description: "Learn about how we collect, use, and protect your personal information at Raju Kumar Pal's Portfolio.",
};

export default function PrivacyPolicy() {
  return <PrivacyContent />;
}
