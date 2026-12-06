import SectionWrapper from "@/components/common/SectionWrapper";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { About } from "@/components/sections/About";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
       <div className="bg-muted/30 py-12 sm:py-16 md:py-20">
        <SectionWrapper className="py-0 text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4 sm:mb-6">
                About <span className="text-primary">Me</span>
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-xl text-muted-foreground">
                Developer, Designer, and Problem Solver.
            </p>
        </SectionWrapper>
      </div>

      <About />

      {/* Experience Timeline Section */}
      <SectionWrapper className="bg-muted/30">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12 text-center">Work Experience</h2>
        <div className="max-w-3xl mx-auto space-y-5 sm:space-y-8">
            {[
                {
                    role: "Senior Full Stack Developer",
                    company: "Tech Solutions Inc.",
                    period: "2023 - Present",
                    description: "Leading a team of developers to build scalable enterprise applications using Next.js and AWS."
                },
                {
                    role: "Frontend Developer",
                    company: "Creative Agency",
                    period: "2021 - 2023",
                    description: "Developed interactive and responsive websites for high-profile clients using React and GSAP."
                },
                {
                    role: "Freelance Developer",
                    company: "Self-Employed",
                    period: "2019 - 2021",
                    description: "Delivered over 20+ custom web projects for small businesses and startups."
                }
            ].map((job, index) => (
                <Card key={index} className="relative border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="px-4 sm:px-6">
                        <div className="flex justify-between items-start flex-col sm:flex-row gap-2">
                             <div>
                                <CardTitle className="text-lg sm:text-xl">{job.role}</CardTitle>
                                <CardDescription className="text-sm sm:text-base md:text-lg font-medium text-foreground/80">{job.company}</CardDescription>
                             </div>
                             <Badge variant="secondary" className="text-xs">{job.period}</Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="px-4 sm:px-6">
                        <p className="text-sm sm:text-base text-muted-foreground">{job.description}</p>
                    </CardContent>
                </Card>
             ))}
        </div>
      </SectionWrapper>

      {/* Education & Certs */}
      <SectionWrapper>
        <div className="grid md:grid-cols-2 gap-8 sm:gap-12">
            <div>
                 <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Education</h2>
                 <div className="space-y-4 sm:space-y-6">
                    <div className="bg-muted/30 p-4 sm:p-6 rounded-lg">
                        <h3 className="font-bold text-base sm:text-lg">Bachelor of Computer Science</h3>
                        <p className="text-primary text-sm sm:text-base font-medium">University of Technology</p>
                        <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 sm:mt-2">2015 - 2019</p>
                    </div>
                 </div>
            </div>
            <div>
                 <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Certifications</h2>
                 <div className="flex flex-col gap-3 sm:gap-4">
                    {['AWS Certified Cloud Practitioner', 'Google UX Design Professional', 'Meta Frontend Developer'].map((cert, i) => (
                        <div key={i} className="flex items-center gap-3 bg-muted/30 p-3.5 sm:p-4 rounded-lg">
                            <div className="h-2 w-2 rounded-full bg-green-500 shrink-0" />
                            <span className="text-sm sm:text-base font-medium">{cert}</span>
                        </div>
                    ))}
                 </div>
            </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
