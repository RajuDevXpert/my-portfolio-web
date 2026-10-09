import dynamic from "next/dynamic";
import SectionWrapper from "@/components/common/SectionWrapper";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionLoader } from "@/components/common/Loader";

const Projects = dynamic(() => import("@/components/sections/Projects").then(mod => mod.Projects), {
  loading: () => <SectionLoader />,
});

export const metadata = {
  title: "Projects | Showcase of Digital Innovation",
  description: "Explore my latest web development projects, from individual tools to large-scale applications built with React and Next.js.",
  keywords: ["Software Projects", "React Applications", "Next.js Examples", "Frontend Portfolio"],
};

export default function ProjectsPage() {
  return (
    <div className="flex flex-col min-h-screen">
       <div className="bg-muted/30 py-20">
        <SectionWrapper className="py-0 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
                My <span className="text-primary">Projects</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-muted-foreground">
                A selection of my recent works, side projects, and open source contributions.
            </p>
        </SectionWrapper>
      </div>
      
      {/* Reusing the projects component for now, but in a real app you might want a more detailed view here */}
      <Projects />

      <SectionWrapper className="pt-0 text-center">
          <p className="text-muted-foreground mb-6">Want to see more? Check out my GitHub profile.</p>
           <Button variant="outline" asChild>
              <Link href="https://github.com" target="_blank">
                  Visit GitHub <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
           </Button>
      </SectionWrapper>
    </div>
  );
}
