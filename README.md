# 🚀 Modern Portfolio | Raju Kumar Pal

A high-performance, visually stunning, and fully responsive portfolio website built with the latest web technologies. Designed for speed, SEO, and premium user experience.

![Portfolio Preview](public/preview.png)

## ✨ Key Features

- **💎 Premium Aesthetics**: Modern design with glassmorphism, sleek dark mode, smooth gradients, and curated typography.
- **� Fully Functional Blog**: A dynamic blog section with SEO-optimized articles, native sharing features (Web Share API), and premium AI-generated visuals.
- **⚡ Performance Optimized**: Implemented **Lazy Loading** with custom premium loaders, achieving lightning-fast initial load times.
- **📱 Fully Responsive**: Pixel-perfect optimization for every screen size, from mobile devices (320px) to massive 4K displays.
- **🎭 Interactive Animations**: Powered by **Framer Motion** for smooth, meaningful transitions and micro-interactions.
- **� Professional Showcasing**: Detailed work history on a dedicated `/about` page and a deep-dive professional journey on `/more-info`.
- **�️ Component Hub (Coming Soon)**: A built-in repository for high-performance, reusable UI components.
- **� Advanced SEO**: Full JSON-LD integration, dynamic metadata for social sharing, and semantic HTML5 structure.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router & Server Components)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Notifications**: [React Toastify](https://fkhadra.github.io/react-toastify/)
- **Charts**: [Recharts](https://recharts.org/) (for Dashboard Previews)

## 📂 Project Structure

```text
src/
├── app/                  # Route Handlers & Pages (Blog, Projects, About, Contact)
├── components/           # UI Components
│   ├── layout/           # Shared UI (Header, Footer, Navigation)
│   ├── sections/         # Homepage & Page-specific sections (Hero, About, Project Cards)
│   ├── pages/            # Core logic for main routes (BlogContent, HomeContent)
│   ├── common/           # Reusable components (BackButton, Loader, SectionWrapper)
│   └── ui/               # Base-level Shadcn components
├── lib/                  # Centralized Data (data.js) & Utility functions
└── public/               # Static assets (Profile Image, Blog Banners, PDFs)
```

## 🚀 Getting Started

### 1. Prerequisite

Ensure you have **Node.js 18+** installed on your system.

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory and add your keys:

```env
NEXT_PUBLIC_ADSENSE_CLIENT_ID=your-adsense-id
NEXT_PUBLIC_CONTACT_PHONE=your-phone
NEXT_PUBLIC_CONTACT_EMAIL=your-email
NEXT_PUBLIC_CONTACT_WHATSAPP=your-whatsapp
NEXT_PUBLIC_SITE_URL=https://yourportfolio.dev
```

### 4. Run the development server

```bash
npm run dev
```

Navigate to [http://localhost:3000](http://localhost:3000) to see the magic!

## 📈 Performance & SEO

This portfolio is engineered for the best possible Lighthouse scores:

- **Code Splitting**: Used `next/dynamic` for heavy sections.
- **Image Optimization**: Leveraged `next/image` with unoptimized fallbacks for local compatibility.
- **Social Metadata**: Properly configured OpenGraph (OG) tags for high-quality previews on WhatsApp, LinkedIn, and X.

## 🤝 Connect with Me

I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.

- **LinkedIn**: [Raju Kumar Pal](https://linkedin.com/in/raju-dev-xpert)
- **GitHub**: [rajukrpal](https://github.com/rajukrpal)
- **Email**: [rajukumarpal95@gmail.com](mailto:rajukumarpal95@gmail.com)
- **WhatsApp**: [+91 6209090900](https://wa.me/9162090900)

---

_Built with 🚀 and precision by Raju Kumar Pal_
