export const portfolioData = {
  name: "Raju Kumar Pal",
  title: "Frontend / Web Developer",
  profileImage: "/profile.jpg",
  contact: {
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "9534388800",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "rajukumarpal95@gmail.com",
    address: "Surat, Gujarat, India",
    whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || "6209090900",
    googleMaps: "https://maps.app.goo.gl/uwW8JWfuq6j1ehtT7",
  },
  documents: {
    resume: "/resume.pdf",
    offerLetter: "/offer-letter.png",
  },
  socials: {
    portfolio: process.env.NEXT_PUBLIC_SITE_URL || "https://raju-kumar-pal.vercel.app",
    github: "https://github.com/rajukrpal",
    linkedin: "https://linkedin.com/in/raju-dev-xpert", 
  },
  summary:
    "Frontend / Web Developer with 1.5+ years of hands-on experience in building responsive and high-performance web applications. Strong expertise in React.js, Next.js, JavaScript, TypeScript, and Tailwind CSS, along with solid experience in API integration, UI optimization, and bug fixing. Proven ability to work on real production projects and deliver clean, scalable, and user-friendly interfaces.",
  skills: {
    frontend: ["HTML", "CSS", "JavaScript", "React.js", "Next.js"],
    styling: ["Tailwind CSS", "Shadcn UI"],
    stateManagement: ["Redux Toolkit", "React Query"],
    backend: ["Node.js", "Express.js"],
    apis: ["REST API", "GraphQL", "API Integration"],
    animations: ["Framer Motion", "GSAP"],
    tools: ["Git", "GitHub", "Postman", "Cursor (AI Tool)"],
    deployment: ["Vercel", "Render"],
    other: ["Responsive Design", "UI Debugging", "Performance Optimization"],
  },
  experience: [
    {
      role: "Senior MERN Stack Developer",
      company: "Alphabet Infotech",
      url: "https://alphabetinfotech.com/",
      location: "Surat",
      period: "Dec 2025 – Present",
      gallery: [],
      description: [
        "Developing core frontend products and client-side applications.",
        "Working on administrative dashboards and interactive web platforms.",
        "Collaborating with backend teams for seamless data flow and UI performance.",
      ],
      projects: [
        {
          name: "DiveInPDF",
          highlights: ["In-house document management product", "High-performance PDF processing", "Sleek user interface"],
        },
        {
          name: "Pro Tools",
          highlights: ["In-house calculator/utility product", "Highly interactive UI", "Complex logical implementations"],
        },
        {
          name: "7Seas Chatbot Admin",
          highlights: ["Administrative dashboard", "Real-time data visualization", "Bot management features"],
        },
        {
          name: "AI Health Checkup",
          highlights: ["AI-driven health screening UI", "Data-heavy interface", "Smooth user onboarding flow"],
        },
        {
          name: "Names Web-app",
          highlights: ["Interactive name generation/mapping", "Responsive design", "Client-specific features"],
        },
      ],
    },
    {
      role: "Frontend Developer",
      company: "Kmphitech",
      url: "https://kmphitech.com/",
      location: "Surat",
      period: "June 2025 – Nov 2025",
      gallery: [
        { url: "/kmphitech/IMG-20251016-WA0007.jpg", caption: "Team Culture" },
        // { url: "/kmphitech/20250827_134441.jpg", caption: "Office Moments" },
        { url: "/kmphitech/IMG-20250827-WA0034.jpg", caption: "Corporate Celebration" },
        { url: "/kmphitech/IMG-20250827-WA0124.jpg", caption: "Work Environment" },
        { url: "/kmphitech/IMG-20250906-WA0003.jpg", caption: "Team Outing" },
        { url: "/kmphitech/20250930_190340.jpg", caption: "Professional Success" },
        { url: "/kmphitech/IMG-20250827-WA0026.jpg", caption: "Collaborative Spirit" },
        { url: "/kmphitech/IMG-20250827-WA0132.jpg", caption: "Office Life" },
        { url: "/kmphitech/IMG-20250904-WA0013.jpg", caption: "Tech Events" },
        { url: "/kmphitech/IMG-20250906-WA0019.jpg", caption: "Daily Synergy" }
      ],
      description: [
        "Developed complete frontend UI with full API integration.",
        "Fixed multiple production bugs and improved overall UI stability.",
        "Merged multiple frontend structures into a single optimized workflow.",
        "Implemented role-based access control (Admin & Sub-Admin).",
        "Integrated provider and caregiver registration with activity tracking.",
      ],
      projects: [
        {
          name: "Pinoyaya Platform",
          highlights: [
            "End-to-end API integration",
            "Admin/Sub-Admin permission management",
            "Account activation/deactivation features",
          ],
        },
        {
          name: "PMS (Project Management System)",
          highlights: [
            "Fully responsive frontend UI",
            "Admin & Project Manager roles",
            "Task tracking, project updates, team management",
          ],
        },
      ],
    },
    {
      role: "Frontend Developer",
      company: "Tan θ Software Studio",
      url: "https://www.tanthetaa.com/",
      location: "Surat",
      period: "Aug 2024 – May 2025",
      gallery: [
        { url: "/tanthetaa/1734060206513.jpg", caption: "Team Event" },
        { url: "/tanthetaa/1739878509533.jpg", caption: "Office Moments" },
        // { url: "/tanthetaa/1739878511409 (1).jpg", caption: "Collaboration" },
        { url: "/tanthetaa/1740715105876.jpg", caption: "Tech Talk" }
      ],
      description: [
        "Worked on React.js & Next.js based applications.",
        "Integrated APIs and implemented smooth UI animations.",
        "Improved performance and mobile responsiveness.",
      ],
      projects: [
        {
          name: "Wavepro",
          highlights: ["GraphQL integration", "Interactive dashboards", "Advanced filtering"],
        },
        {
          name: "Oxablock Platform",
          highlights: ["RWA Tokenization", "KYC flows", "Blockchain UI"],
        },
        {
          name: "Codem Infotech",
          highlights: ["SEO optimization", "Next.js performance", "Corporate showcasing"],
        },
        {
          name: "CiscoBlock",
          highlights: ["Smooth animations", "Framer Motion/GSAP", "High-end UI/UX"],
        },
      ],
    },
    {
      role: "React.js Intern",
      company: "Rising Star Infotech",
      url: "https://risingstarinfotech.com/",
      location: "Surat",
      period: "2023 – 2024",
      gallery: [
        { url: "/rising-star/1695209448196.jpg", caption: "Internship Memories" },
        // { url: "/rising-star/1695209447452.jpg", caption: "Team Learning" },
        { url: "/rising-star/1693635562095.jpg", caption: "Project Discussion" },
        { url: "/rising-star/1693635561843.jpg", caption: "Office Environment" },
        { url: "/rising-star/1695209448188.jpg", caption: "Skill Development" },
        { url: "/rising-star/1715352453341.jpg", caption: "Success Moments" },
        { url: "/rising-star/1693635561975.jpg", caption: "Learning Phase" },
        { url: "/rising-star/1693635562088.jpg", caption: "Collaborative Work" },
        { url: "/rising-star/1693635562115.jpg", caption: "Interactive Session" },
        { url: "/rising-star/1693635562076.jpg", caption: "Office Vibe" }
      ],
      description: [
        "Learned production-level React.js development.",
        "Built reusable components and responsive layouts.",
        "Gained experience in real-world frontend workflows.",
      ],
      projects: [
        {
          name: "TrueBus Platform",
          highlights: [
            "Sign-in & Sign-up UI with Material UI",
            "API integration using Axios",
            "Responsive dashboard development"
          ],
        },
        {
          name: "Fashion & Trends Landing Page",
          highlights: [
            "Elegant UI for fashion showcasing",
            "Reusable component architecture",
            "Responsive design implementation"
          ],
        },
      ],
    },
  ],
  projects: [
    {
      title: "Copy Paste Component Hub",
      summary: "A premium collection of reusable and highly customizable UI components built for speed.",
      points: [
        "Curated library of essential components like Forms, Modals, and Navigation.",
        "Zero dependency copy-paste architecture for easy integration.",
        "Beautifully designed with built-in dark mode and accessibility support.",
      ],
      tags: ["React", "Tailwind CSS", "UI/UX", "Library"],
      link: "#",
    },
    {
      title: "Scientific Calculator",
      summary: "A high-performance calculator with complex mathematical functions.",
      points: [
        "Implemented logical operations and mathematical functions.",
        "Designed a sleek, responsive UI with dark mode support.",
        "Optimized for quick keyboard-based interactions.",
      ],
      tags: ["JavaScript", "HTML5", "CSS3", "Logic"],
      link: "#",
    },
    {
      title: "PDF Converter Pro",
      summary: "Fast and secure tool to convert documents into PDF format.",
      points: [
        "Integrated client-side libraries for document processing.",
        "Ensured data privacy by processing files locally.",
        "Clean and minimal UI focused on user experience.",
      ],
      tags: ["React", "PDF.js", "File System", "Tailwind"],
      link: "#",
    },
    {
      title: "Real-time Weather App",
      summary: "Get precise weather updates with beautiful dynamic backgrounds.",
      points: [
        "Integrated OpenWeatherMap API for live updates.",
        "Dynamic theme changes based on current weather conditions.",
        "Location-based forecasting with high accuracy.",
      ],
      tags: ["React", "REST API", "Geolocator", "Animations"],
      link: "#",
    },
    {
      title: "Daily News Hub",
      summary: "Stay updated with the latest headlines across various categories.",
      points: [
        "Integrated NewsAPI for real-time global news fetching.",
        "Category-based filtering (Tech, Business, Sports, etc.).",
        "Optimized image loading and smooth pagination.",
      ],
      tags: ["React", "REST API", "Tailwind", "Pagination"],
      link: "#",
    },
    {
      title: "Interactive Quiz App",
      summary: "A fun and engaging way to test your knowledge on various subjects.",
      points: [
        "Multiple difficulty levels and category selections.",
        "Real-time score tracking and result analytics.",
        "Smooth animations between questions using Framer Motion.",
      ],
      tags: ["JavaScript", "React", "Framer Motion", "Logic"],
      link: "#",
    },
  ],
  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "D K College, Bihar",
      period: "2019 – 2023",
    },
  ],
  languages: ["Hindi", "Gujarati", "English"],
  blogs: [
    {
      id: 1,
      title: "Why Next.js is the Best Framework for 2026",
      summary: "Explore the reasons why Next.js continues to dominate the web development landscape with its latest features and performance boosts.",
      content: "Next.js has revolutionized how we build web applications. In 2026, it remains the top choice for developers due to its focus on performance, SEO, and developer experience.\n\n### 1. Server Components & Streaming\nBy rendering components on the server, Next.js significantly reduces the amount of JavaScript sent to the browser. Streaming then allows users to see parts of the page as they load, creating a much faster perceived speed.\n\n### 2. Partial Prerendering (PPR)\nPPR combines the best of static and dynamic rendering. It allows static parts of a page to be served instantly, while dynamic parts (like user data) are streamed in as they're ready.\n\n### 3. Built-in SEO Optimization\nWith the Metadata API and automatic image/font optimization, Next.js ensures your site is ready for search engines without manual configuration.\n\nBuilding with Next.js in 2026 means you are leveraging a framework that is constantly evolving to solve modern web challenges.",
      date: "Jan 04, 2026",
      category: "Development",
      slug: "why-nextjs-is-best-2026",
      image: "/blogs/nextjs-blog.jpg"
    },
    {
      id: 2,
      title: "Mastering Tailwind CSS for Modern UI",
      summary: "Learn how to build stunning, responsive user interfaces quickly using the power of Tailwind CSS utility-first approach.",
      content: "Tailwind CSS has fundamentally changed how we think about styling. Instead of writing separate CSS files, we build designs directly in our HTML using utility classes.\n\n### Why Tailwind CSS?\n- **Consistency**: It uses a predefined design system (colors, spacing, etc.), ensuring your UI remains cohesive.\n- **Speed**: You don't have to switch between files or think of class names daily.\n- **Performance**: The JIT (Just-In-Time) compiler ensures your final CSS bundle only contains the classes you actually used.\n\n### Best Practices for 2026\n1. **Use Theme Configuration**: Customize your `tailwind.config.js` to match your brand's unique identity.\n2. **Arbitrary Values**: Use `-[...]` only when absolutely necessary to maintain system consistency.\n3. **Modern CSS Features**: Leverage Tailwind's support for Container Queries and logical properties to build truly responsive layouts.",
      date: "Jan 02, 2026",
      category: "Design",
      slug: "mastering-tailwind-css",
      image: "/blogs/tailwind-blog.jpg"
    },
    {
      id: 3,
      title: "The Power of Framer Motion in React",
      summary: "How to add high-end animations to your web applications without sacrificing performance or accessibility.",
      content: "Animations can make or break a user experience. Framer Motion is the industry standard for React animations because it is declarative, powerful, and easy to use.\n\n### Core Concept: The `motion` Component\nBy simply adding `motion.` to your tags (e.g., `<motion.div>`), you unlock a world of animation properties like `animate`, `initial`, `whileHover`, and `exit`.\n\n### Layout Animations\nOne of the most powerful features is `layout` transitions. When you change the state of a component (like its size or position), Framer Motion automatically calculates the intermediate frames to create a smooth transition.\n\n### Accessibility Matters\nAlways use the `ReducedMotion` hook to respect user preferences. If a user has 'Reduce Motion' enabled in their OS, your site should automatically simplify or disable heavy animations.",
      date: "Dec 30, 2025",
      category: "Animation",
      slug: "power-of-framer-motion",
      image: "/blogs/animation.jpg"
    },
    {
      id: 4,
      title: "Optimizing Web Performance in 2026",
      summary: "Top techniques to achieve 100/100 Lighthouse scores and provide a lightning-fast experience to your users.",
      content: "Web performance is a critical factor for both user retention and SEO ranking. In 2026, users expect sites to be interactive in less than a second.\n\n### Key Metrics to Monitor\n- **LCP (Largest Contentful Paint)**: Measures loading performance.\n- **INP (Interaction to Next Paint)**: Measures responsiveness.\n- **CLS (Cumulative Layout Shift)**: Measures visual stability.\n\n### Optimization Checklist\n1. **Format Images**: Use next-gen formats like AVIF or WebP through Next.js `<Image />` component.\n2. **Code Splitting**: Dynamic imports in Next.js help load code only when it's needed.\n3. **Edge Caching**: Utilize CDNs and Edge Functions to serve content closer to your users.\n4. **Font Optimization**: Use variable fonts and self-host them to avoid external latency.",
      date: "Dec 28, 2025",
      category: "Performance",
      slug: "optimizing-web-performance",
      image: "/blogs/performance.jpg"
    },
    {
      id: 5,
      title: "JavaScript ES2025: New Features You Should Know",
      summary: "A deep dive into the latest JavaScript features that are changing the way we write clean and efficient code.",
      content: "JavaScript continues to evolve at a rapid pace. The ES2025 update brings several improvements that make the language more robust for complex applications.\n\n### 1. The Temporal API\nHandling dates in JS has always been painful. The new Temporal API provides a more modern and predictable way to manage dates, times, and time zones without relying on external libraries like Moment.js.\n\n### 2. Record and Tuple\nThese are new immutable data structures. A Record is like an object but immutable, and a Tuple is like an array but immutable. This makes state management and comparison much safer.\n\n### 3. Top-level Await Fixes\nImproved support for top-level await makes it easier to manage asynchronous modules and configurations during the initialization phase.",
      date: "Dec 25, 2025",
      category: "JavaScript",
      slug: "javascript-es2025-features",
      image: "/blogs/js.jpg"
    },
    {
      id: 6,
      title: "Building Accessible UIs with Shadcn/UI",
      summary: "Why accessible design is non-negotiable and how Shadcn/UI helps you achieve it with beautiful, accessible components.",
      content: "Web accessibility (a11y) is about ensuring that your website can be used by everyone, including people who use screen readers or keyboard navigation.\n\n### The Shadcn/UI Advantage\nShadcn/UI is built on top of Radix UI, which handles all the complex ARIA patterns and keyboard interactions for you. This allows you to focus on the styling while knowing the accessibility is handled correctly.\n\n### Essential Checkpoints\n- **Color Contrast**: Ensure text is readable against its background.\n- **Semantic HTML**: Use `<button>` for actions and `<a>` for navigation.\n- **Keyboard Focus**: Never hide the focus ring; it's essential for keyboard users to know where they are on the page.",
      date: "Dec 20, 2025",
      category: "UI/UX",
      slug: "accessible-ui-shadcn",
      image: "/blogs/uiux.jpg"
    },
    {
      id: 7,
      title: "State Management: Redux vs Context API vs Zustand",
      summary: "Choosing the right state management tool based on your React project's size, complexity, and performance needs.",
      content: "State management is one of the biggest challenges in React development. In 2026, the 'single source of truth' philosophy remains relevant, but the tools have evolved.\n\n### When to use what?\n- **Context API**: Perfect for simple global data like themes, user authentication, or language settings. Avoid it for high-frequency updates as it can cause performance issues.\n- **Zustand**: The modern favorite. It is lightweight, fast, and has almost no boilerplate. Great for 90% of medium-to-large projects.\n- **Redux Toolkit**: Still the best for extremely large, complex enterprise applications where multi-developer coordination and strict data flow are required.\n\nAlways start simple and only add complexity when the project demands it.",
      date: "Dec 15, 2025",
      category: "React",
      slug: "state-management-comparison",
      image: "/blogs/react.jpg"
    },
    {
      id: 8,
      title: "The Rise of AI in Web Development",
      summary: "Learn how to use AI-assisted coding tools like Cursor and Copilot to increase your efficiency and write better code.",
      content: "AI is not here to replace developers; it is here to act as a powerful co-pilot. By using AI correctly, you can automate repetitive tasks and focus on high-level architecture.\n\n### Effective AI Workflow\n1. **Refactoring**: Use AI to suggest cleaner versions of your complex functions.\n2. **Testing**: Let AI generate initial unit tests for your components.\n3. **Debugging**: AI is incredibly fast at identifying syntax errors or common logic bugs.\n\n### The Human Touch\nRemember that AI can hallucinate. Always review every line of code it suggests to ensure it aligns with your project's security and performance standards.",
      date: "Dec 10, 2025",
      category: "Trends",
      slug: "ai-in-web-development",
      image: "/blogs/ai.jpg"
    },
    {
      id: 9,
      title: "Responsive Design Strategies for 4K Displays",
      summary: "Tips for ensuring your website looks stunning on everything from small mobile screens to massive ultrawide monitors.",
      content: "With the proliferation of high-resolution displays, standard 1920px designs are no longer enough. We must build layouts that scale gracefully.\n\n### 1. Container Queries\nUnlike Media Queries which look at the whole screen, Container Queries look at the size of the parent element. This makes components truly reusable regardless of where they are placed.\n\n### 2. Fluid Typography\nUse `clamp()` in CSS to define a font size that grows and shrinks smoothly between a minimum and maximum value, avoiding the jumpiness of multiple breakpoints.\n\n### 3. SVG Assets\nAlways use SVGs for logos and icons. They are infinitely scalable and have zero quality loss on Retina or 4K screens.",
      date: "Dec 05, 2025",
      category: "Design",
      slug: "responsive-design-4k",
      image: "/blogs/responsive.jpg"
    },
    {
      id: 10,
      title: "Secure Your API Integration in Next.js",
      summary: "Best practices for handling sensitive data, environment variables, and secure data fetching in modern web apps.",
      content: "Security should never be an afterthought. In a world of increasing cyber threats, protecting your users' data is your primary responsibility.\n\n### 1. Server-Side Fetching\nIn Next.js, always fetch sensitive data on the server. This ensures that API keys and internal logic are never exposed to the client-side browser console.\n\n### 2. Environment Variables\nNever hardcode secrets. Use `.env.local` for local development and manage production secrets through your hosting provider (like Vercel or Netlify).\n\n### 3. Sanitize User Input\nAlways validate and sanitize data coming from forms to prevent SQL injection or Cross-Site Scripting (XSS) attacks.",
      date: "Dec 01, 2025",
      category: "Backend",
      slug: "secure-api-nextjs",
      image: "/blogs/security.jpg"
    },
    {
      id: 11,
      title: "Understanding React Server Components (RSC)",
      summary: "A simplified guide to the shift in React's architecture and how Server Components improve performance and security.",
      content: "React Server Components are a paradigm shift. They allow us to build rich, interactive apps with significantly less client-side JavaScript.\n\n### How it works\nServer Components execute on the server and send a pre-rendered result to the client. Only components that need user interaction (like forms or toggles) are marked with `'use client'` and send JavaScript to the browser.\n\n### Benefits of RSC\n- **Zero Bundle Size**: Data-fetching logic and heavy libraries (like Markdown parsers) stay on the server.\n- **Direct Database Access**: You can query your database directly inside a component without an intermediate API layer.\n- **Automatic Code Splitting**: It naturally organizes your code into smaller, more efficient chunks.",
      date: "Nov 25, 2025",
      category: "React",
      slug: "understanding-rsc",
      image: "/blogs/react-server.jpg"
    },
    {
      id: 12,
      title: "Freelancing: How to Get Your First Global Client",
      summary: "Practical strategies for Indian developers to land high-paying projects on global platforms like Upwork and LinkedIn.",
      content: "Freelancing gives you the freedom to work on what you love, but finding that first client is often the hardest part.\n\n### 1. Build a 'Proof-of-Skill' Portfolio\nDon't just list technologies. Show results. Build full-stack clones of popular apps or solve a real-world problem for a local business.\n\n### 2. Craft a Niche\nInstead of being a 'Full-Stack Developer', be the 'Next.js Performance Specialist'. Specialization allows you to charge higher rates and attract more specific clients.\n\n### 3. Professional Communication\nYour English doesn't have to be perfect, but your clarity does. Respond quickly, ask deep questions about the business problem, and always under-promise and over-deliver.",
      date: "Nov 20, 2025",
      category: "Business",
      slug: "freelancing-guide",
      image: "/blogs/business.jpg"
    },
    {
      id: 13,
      title: "TypeScript Mastery: Advanced Types for Developers",
      summary: "Take your TypeScript skills to the next level by understanding generics, conditional types, and utility types for safer code.",
      content: "TypeScript is more than just adding types to your variables. Its advanced features allow you to build extremely flexible and safe APIs.\n\n### Generics\nGenerics are like variables for your types. They allow you to write functions that work with multiple types while still maintaining type safety.\n\n### Conditional Types\nThis is basically 'If/Else' logic for your types. It allows your types to change based on the input, which is incredibly powerful for complex library development.\n\n### Utility Types\nMaster types like `Partial`, `Pick`, `Omit`, and `Record`. They save time and prevent you from rewriting interfaces unnecessarily.",
      date: "Nov 15, 2025",
      category: "JavaScript",
      slug: "typescript-mastery",
      image: "/blogs/ts.jpg"
    },
    {
      id: 14,
      title: "The Importance of SEO for Personal Portfolios",
      summary: "Why ranking on page 1 of Google is essential for building your personal brand and attracting recruiters organically.",
      content: "If you're a developer and your portfolio isn't visible on Google, you're missing out on 90% of your potential opportunities.\n\n### Core SEO Principles\n- **Keywords**: Include terms like 'Frontend Developer in Surat' or 'Next.js Freelancer' naturally in your headings.\n- **Speed**: Google ranks fast sites higher. Use optimizations we discussed in previous articles.\n- **Content Quality**: Regularly posting helpful articles (like this one!) shows Google that your site is an authority in its field.\n\nDon't just build a site; build a destination that search engines love to recommend.",
      date: "Nov 10, 2025",
      category: "Marketing",
      slug: "seo-for-portfolios",
      image: "/blogs/seo.jpg"
    },
    {
      id: 15,
      title: "Building Micro-interactions with CSS and JS",
      summary: "Learn how the smallest details in your UI can make a huge difference in how users perceive your website's quality and craftsmanship.",
      content: "Micro-interactions are the silent ambassadors of your brand. They are the small animations that happen when a user clicks a button, hover over a card, or refreshes a page.\n\n### Why they matter\n- **Feedback**: They tell the user that their action was successful.\n- **Engagement**: They make the user want to interact with the page more.\n- **Personality**: They define whether your site feels 'corporate' or 'playful'.\n\n### Tooling for 2026\nCombine Tailwind CSS for utility transitions with Framer Motion for more complex physics-based micro-animations.",
      date: "Nov 05, 2025",
      category: "UI/UX",
      slug: "micro-interactions-guide",
      image: "/blogs/ui-details.jpg"
    },
    {
      id: 16,
      title: "Modern Database Choices for React Apps",
      summary: "A comparison of Prisma, Supabase, and MongoDB to help you choose the best database for your next full-stack project.",
      content: "Choosing the right database is one of the most important architectural decisions you will make.\n\n### 1. Supabase (The Modern Standard)\nIf you want the power of PostgreSQL with a developer experience like Firebase, Supabase is the winner. It provides real-time syncing, authentication, and file storage out of the box.\n\n### 2. Prisma with SQL\nIf you prefer high-type safety and complex relational data, Prisma ORM with a traditional SQL database (like PlanetScale) is an excellent choice for React developers.\n\n### 3. MongoDB\nStill the best for projects where the data structure is flexible and rapidly changing. Great for CMS systems or prototyping.",
      date: "Nov 01, 2025",
      category: "Backend",
      slug: "database-choices-2026",
      image: "/blogs/database.jpg"
    },
    {
      id: 17,
      title: "Career Growth: Moving from Junior to Senior Dev",
      summary: "The technical skills and mentalities required to level up in the tech industry and take on more senior responsibilities.",
      content: "Becoming a 'Senior' developer isn't just about years of experience; it's about the range of problems you can solve.\n\n### The Shift in Mentality\n- **Ownership**: Taking a feature from a vague idea to a polished, deployed result without constant hand-holding.\n- **Mentorship**: Helping those around you improve and writing code that is easy for others to read.\n- **System Design**: Thinking about how different parts of an application interact, rather than just solving the immediate bug.\n\nKeep learning, stay curious, and always aim to build things that are better than what you built yesterday.",
      date: "Oct 25, 2025",
      category: "Career",
      slug: "junior-to-senior-dev",
      image: "/blogs/career.jpg"
    },
  ]
};
