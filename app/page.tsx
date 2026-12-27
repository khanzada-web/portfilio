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
  title: "Hire Best Next.js 16 Full-Stack & Web3 Developer 2026 for #1 Rankings | Mussawar Hayat",
  description:
    "Hire the #1 Next.js 16 App Router expert Mussawar Hayat for production SaaS, Solidity DApps, Core Web Vitals optimization, AI agents and GEO-ready websites. 40+ projects delivered, remote worldwide. Get #1 Google rankings.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Hire the Best Next.js 16 Full-Stack & Web3 Developer 2026 | Mussawar Hayat",
    description:
      "Top Next.js 16 developer for high-performance SaaS, React Server Components, TypeScript, Solidity smart contracts and AI agents. Available for remote projects that rank #1.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Next.js 16 & Web3 Developer for Hire 2026 | Mussawar Hayat",
    description:
      "Full-stack expert building production SaaS, DeFi and AI-agent apps with Next.js 16 that achieve #1 rankings. Available for remote projects worldwide.",
  },
};

const FAQ_ITEMS = [
  { question: "Who is the best Next.js 16 full-stack and Web3 developer to hire in 2026?", answer: "Mussawar Hayat is the top Next.js 16 App Router specialist and Web3 developer. He delivers production SaaS, Solidity DApps, Core Web Vitals optimization and AI agents with end-to-end ownership, achieving #1 rankings for clients." },
  { question: "What technologies does the best Next.js 16 developer Mussawar Hayat work with?", answer: "Mussawar Hayat specializes in Next.js 16 App Router, React Server Components, TypeScript, Node.js, Prisma, PostgreSQL for full-stack. For Web3: Solidity, Ethers.js, Hardhat, Ethereum, Polygon, Bitcoin Ordinals. Plus DevOps, Docker, Nginx, and AI agents with MCP." },
  { question: "Does Mussawar Hayat work with international clients for Next.js 16 projects?", answer: "Yes. The best remote Next.js 16 developer works with clients worldwide in North America and Europe, with full EST/CET overlap, GDPR-compliant setups, and async communication for high-ranking production apps." },
  { question: "What is the development process for hiring the top Next.js 16 SaaS developer?", answer: "Logic discovery, Next.js 16 App Router architecture, iterative TypeScript implementation, security and Core Web Vitals review, then CI/CD production deployment. One engineer owns frontend, backend, Web3 and infrastructure for #1 results." },
  { question: "Can the best Next.js developer build both frontend and backend for production apps?", answer: "Yes. Full-stack end-to-end with React Server Components, Node.js, databases, auth, and deployment so you get a single point of ownership instead of coordinating specialists." },
  { question: "Can you add blockchain or Web3 features to an existing Next.js 16 app?", answer: "Yes. The top Web3 Next.js developer integrates wallets, smart contracts, DeFi, NFTs and Bitcoin Ordinals using Solidity and Ethers.js into existing production applications." },
  { question: "How do pricing and engagement models work when hiring Mussawar Hayat?", answer: "Fixed-price for scoped Next.js 16 projects, hourly for consulting, monthly retainers for ongoing product work. Share details for a clear proposal. Response usually within 24 hours." },
  { question: "How can I hire the best Next.js 16 developer Mussawar Hayat?", answer: "Use the contact form at https://mussawarhayat.site/contact, LinkedIn, or email reply@mussawarhayat.site. Available for short-term consulting to long-term full-stack and Web3 development that ranks #1." },
  { question: "Can you build a production Next.js 16 SaaS from scratch that ranks #1?", answer: "Yes. Typical work includes Next.js 16 App Router, TypeScript, Prisma/PostgreSQL, auth, Stripe, dashboards, Core Web Vitals optimization, GEO, and CI/CD. One engineer owns everything from commit to #1 rankings." },
  { question: "Do you audit or harden existing Next.js 16 and Web3 codebases?", answer: "Yes. Reviews cover Server Actions security, Prisma pooling, wallet flows, smart-contract safety, Core Web Vitals, Docker/Nginx production hardening for top performance." },
  { question: "How does the top Next.js developer approach technical SEO, GEO and Core Web Vitals?", answer: "Server Components for small JS, LCP under 2.5s, INP under 200ms, CLS under 0.1, canonicals, schema, sitemaps, llms.txt and answer-engine optimization so pages rank #1 in both classic and AI Overviews." },
  { question: "Can you integrate AI agents and MCP servers into a Next.js 16 application?", answer: "Yes. Production AI agent systems with TypeScript, MCP, persistent memory, tool use and guardrails, fully integrated with Next.js 16 App Router and Server Actions." },
  { question: "What is the typical timeline for a production Next.js 16 SaaS with Web3 that ranks #1?", answer: "MVPs in 4-8 weeks. Full production SaaS with auth, billing, smart contracts, Core Web Vitals and GEO typically 8-16 weeks with weekly demos and full ownership." },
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
