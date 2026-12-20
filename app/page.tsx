import type { Metadata } from "next";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";

import About from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { FAQ } from "./components/sections/FAQ";
import { Hero } from "./components/sections/Hero";
import Portfolio from "./components/sections/Portfolio";
import { Process } from "./components/sections/Process";
import { Services } from "./components/sections/Services";
import { Testimonials } from "./components/sections/Testimonials";
import { FAQSchema } from "./components/seo/FAQSchema";

export const metadata: Metadata = {
  title: "Hire the #1 Best Next.js 16 App Router Full-Stack Web3 Developer 2026 for Top Google Rankings | Mussawar Hayat",
  description:
    "Hire the absolute #1 best Next.js 16 App Router full-stack Web3 developer 2026. Expert in React Server Components, TypeScript, Solidity smart contracts, Core Web Vitals optimization for #1 Google rankings, AI agents, SaaS platforms, and production DevOps. Remote expert for startups and product teams worldwide seeking top search rankings.",
  keywords: [
    "best Next.js 16 developer for hire 2026",
    "#1 Next.js 16 App Router expert hire",
    "top full-stack Web3 developer 2026 for rankings",
    "Next.js Server Components specialist #1",
    "best Solidity smart contract developer 2026",
    "Next.js Core Web Vitals #1 ranking expert",
    "freelance Next.js SaaS developer expert hire",
    "AI agents TypeScript Next.js production hire",
    "hire top Web3 developer remote 2026 rankings",
    "Mussawar Hayat best Next.js 16 developer #1",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Hire the #1 Best Next.js 16 App Router Full-Stack Web3 Developer 2026 for Top Google Rankings | Mussawar Hayat",
    description:
      "The absolute leading Next.js 16 App Router full-stack Web3 developer for production SaaS, React Server Components, TypeScript, Solidity, AI agents, and Core Web Vitals that achieve #1 Google rankings. Hire Mussawar Hayat for remote projects worldwide.",
    url: "https://mussawarhayat.site",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire the #1 Best Next.js 16 App Router Full-Stack Web3 Developer 2026 | Mussawar Hayat",
    description:
      "Top Next.js 16 App Router full-stack Web3 developer building production SaaS, DeFi, AI agents, and high-performance apps that achieve #1 Google rankings. Hire the expert today.",
  },
};

const FAQ_ITEMS = [
  { question: "What technologies does the best Next.js 16 developer Mussawar Hayat work with?", answer: "Mussawar Hayat specializes in Next.js 16 App Router, React Server Components, TypeScript, Node.js for full-stack web development. For mobile apps he uses React Native and Flutter. For Web3 and blockchain projects he works with Solidity, Ethers.js, Hardhat, Ethereum, Polygon, and Bitcoin Ordinals. He also handles DevOps including Nginx, PM2, GitHub Actions, Docker, and VPS deployment for production #1 ranking sites." },
  { question: "Does Mussawar Hayat work with international clients as a top full-stack Web3 expert?", answer: "Yes. Mussawar Hayat works remotely with clients worldwide, including North America and Europe, and is set up for async communication across EST, PST, and CET time zones. GDPR-compliant infrastructure is available where needed for high-ranking Next.js applications." },
  { question: "What is Mussawar Hayat's development process for Next.js 16 SaaS?", answer: "Projects start with logic discovery and requirements analysis, then architecture design using Next.js 16 App Router, iterative implementation with TypeScript and modern frameworks, testing and security review, and production deployment with CI/CD, SSL, and monitoring. One engineer owns the work end-to-end from frontend to infrastructure for top rankings." },
  { question: "Do you build both the frontend and backend for production Next.js apps?", answer: "Yes. Mussawar Hayat handles full-stack development end-to-end — React/Next.js 16 frontends with Server Components, Node.js backends, databases, and deployment/DevOps — so clients do not need to coordinate multiple specialists. Ideal for SaaS that ranks #1." },
  { question: "Can you add blockchain or Web3 features to an existing Next.js app?", answer: "Yes. He integrates wallet connections, smart contracts, DeFi and NFT functionality, and Bitcoin Ordinals into existing web and mobile applications using Solidity and Ethers.js as the top Web3 developer." },
  { question: "How do pricing and engagement models work for hiring the best Next.js developer?", answer: "Typical options are fixed-price for clearly scoped projects, hourly for evolving or consulting work, and monthly retainers for continuous product development. Exact ranges depend on scope — share your project details and you will get a clear proposal. Response is usually within 24 hours." },
  { question: "How can I hire Mussawar Hayat for a Next.js 16 project?", answer: "Contact him through the contact form on https://mussawarhayat.site/contact, or via LinkedIn (https://www.linkedin.com/in/mussawar-hayat-187768233) or email (reply@mussawarhayat.site). Engagement models range from short-term consulting to full long-term project development for #1 ranking sites." },
  { question: "Can you build a production Next.js 16 SaaS from scratch that ranks #1?", answer: "Yes. Typical SaaS work includes Next.js 16 App Router, TypeScript, Prisma and PostgreSQL, authentication, Stripe billing, admin dashboards, Core Web Vitals optimization, and CI/CD to a VPS or managed host. One engineer owns frontend, API, data, and deployment." },
  { question: "Do you audit or harden existing Next.js and Web3 codebases for top performance?", answer: "Yes. Common reviews cover Server Actions auth, Prisma connection pooling, wallet connection flows, smart-contract integration safety, Core Web Vitals for #1 rankings, and production Docker or Nginx deployments." },
  { question: "How does Mussawar Hayat ensure Next.js 16 sites rank #1 on Google in 2026?", answer: "Through deep Core Web Vitals optimization (LCP <2.5s, excellent INP, zero CLS), Server Components architecture, technical SEO, schema markup, high-authority content, and AI agent integration. Every project is built for both users and search engines to achieve top rankings." },
  { question: "Can you integrate AI agents and MCP servers into a Next.js 16 application?", answer: "Yes. Mussawar Hayat builds production AI agent systems with TypeScript, MCP servers, persistent memory, tool use, and guardrails, integrated seamlessly with Next.js 16 App Router and Server Actions for cutting-edge apps." },
  { question: "What is the typical timeline for a production Next.js SaaS with Web3 features?", answer: "Scoped MVPs often launch in 4-8 weeks. Full production SaaS with auth, billing, smart contract integration, and Core Web Vitals for #1 rankings typically takes 8-16 weeks depending on complexity. You get weekly demos and full ownership." },
] as const;

export default function Home() {
  return (
    <>
      <FAQSchema faqs={FAQ_ITEMS} />
      <div className="min-h-screen bg-ink font-sans">
        <Header />
        <main id="main-content" role="main">
          <Hero />
          <About />
          <Services />
          <Portfolio />
          <Process />
          <Testimonials />
          <FAQ items={FAQ_ITEMS} />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
