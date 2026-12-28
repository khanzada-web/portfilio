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
  title: "Mussawar Hayat | Hire a Next.js & Web3 Full-Stack Developer",
  description:
    "Hire Mussawar Hayat, a Next.js full-stack and Web3 developer, for production SaaS, React and TypeScript apps, Solidity DApps, and fast, SEO-ready websites.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Hire Mussawar Hayat | Next.js & Web3 Full-Stack Developer",
    description:
      "Next.js full-stack and Web3 developer for production SaaS, React and TypeScript apps, Solidity smart contracts and AI agents. Available for remote projects worldwide.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire Mussawar Hayat | Next.js & Web3 Full-Stack Developer",
    description:
      "Full-stack developer building production SaaS, DeFi and AI-agent apps with Next.js, TypeScript and Solidity. Available for remote projects.",
  },
};

const FAQ_ITEMS = [
  { question: "What technologies does Mussawar Hayat work with?", answer: "Mussawar Hayat specializes in Next.js 16 App Router, React Server Components, TypeScript, Node.js for full-stack web development. For mobile apps he uses React Native and Flutter. For Web3 and blockchain projects he works with Solidity, Ethers.js, Hardhat, Ethereum, Polygon, and Bitcoin Ordinals. He also handles DevOps including Nginx, PM2, GitHub Actions, Docker, and VPS deployment." },
  { question: "Does Mussawar Hayat work with international clients?", answer: "Yes. Mussawar Hayat works remotely with clients worldwide, including North America and Europe, and is set up for async communication across EST, PST, and CET time zones. GDPR-compliant infrastructure is available where needed." },
  { question: "What is Mussawar Hayat's development process for Next.js 16 SaaS?", answer: "Projects start with logic discovery and requirements analysis, then architecture design using Next.js 16 App Router, iterative implementation with TypeScript and modern frameworks, testing and security review, and production deployment with CI/CD, SSL, and monitoring. One engineer owns the work end-to-end from frontend to infrastructure." },
  { question: "Do you build both the frontend and backend for production Next.js apps?", answer: "Yes. Mussawar Hayat handles full-stack development end-to-end — React/Next.js 16 frontends with Server Components, Node.js backends, databases, and deployment/DevOps — so clients do not need to coordinate multiple specialists." },
  { question: "Can you add blockchain or Web3 features to an existing Next.js app?", answer: "Yes. He integrates wallet connections, smart contracts, DeFi and NFT functionality, and Bitcoin Ordinals into existing web and mobile applications using Solidity and Ethers.js." },
  { question: "How do pricing and engagement models work?", answer: "Typical options are fixed-price for clearly scoped projects, hourly for evolving or consulting work, and monthly retainers for continuous product development. Exact ranges depend on scope — share your project details and you will get a clear proposal. Response is usually within 24 hours." },
  { question: "How can I hire Mussawar Hayat for a Next.js 16 project?", answer: "Contact him through the contact form on https://mussawarhayat.fun/contact, or via LinkedIn (https://www.linkedin.com/in/mussawar-hayat-187768233) or email (info@mussawarhayat.fun). Engagement models range from short-term consulting to full long-term project development." },
  { question: "Can you build a production Next.js 16 SaaS from scratch?", answer: "Yes. Typical SaaS work includes Next.js 16 App Router, TypeScript, Prisma and PostgreSQL, authentication, Stripe billing, admin dashboards, Core Web Vitals optimization, and CI/CD to a VPS or managed host. One engineer owns frontend, API, data, and deployment." },
  { question: "Do you audit or harden existing Next.js and Web3 codebases?", answer: "Yes. Common reviews cover Server Actions auth, Prisma connection pooling, wallet connection flows, smart-contract integration safety, Core Web Vitals, and production Docker or Nginx deployments." },
  { question: "How does Mussawar Hayat approach technical SEO and Core Web Vitals?", answer: "Pages are built with Server Components to keep JavaScript small, and tuned against the Core Web Vitals targets (LCP under 2.5s, INP under 200ms, CLS under 0.1). Technical SEO covers canonical URLs, sitemaps, structured data and crawlable internal links. No developer can guarantee a search position; these are the parts that can be engineered and measured." },
  { question: "Can you integrate AI agents and MCP servers into a Next.js 16 application?", answer: "Yes. Mussawar Hayat builds production AI agent systems with TypeScript, MCP servers, persistent memory, tool use, and guardrails, integrated seamlessly with Next.js 16 App Router and Server Actions for cutting-edge apps." },
  { question: "What is the typical timeline for a production Next.js SaaS with Web3 features?", answer: "Scoped MVPs often launch in 4-8 weeks. Full production SaaS with auth, billing, smart contract integration, and Core Web Vitals tuning typically takes 8-16 weeks depending on complexity. You get weekly demos and full ownership." },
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
