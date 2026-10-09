import dynamic from "next/dynamic";
import { PageLoader } from "@/components/common/Loader";

const TermsContent = dynamic(() => import("@/components/pages/TermsContent"), {
  loading: () => <PageLoader />,
});

export const metadata = {
  title: "Terms & Conditions | Legal Guidelines",
  description: "Read the rules and regulations for using Raju Kumar Pal's portfolio website and services.",
};

export default function TermsConditions() {
  return <TermsContent />;
}
