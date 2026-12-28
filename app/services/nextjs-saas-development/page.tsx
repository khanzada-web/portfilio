import type { Metadata } from 'next'
import Link from 'next/link'
import { FiArrowUpRight } from 'react-icons/fi'
import { Reveal } from '@/app/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/app/components/motion/Stagger'
import { BreadcrumbSchema } from '@/app/components/seo/BreadcrumbSchema'
import { FAQSchema } from '@/app/components/seo/FAQSchema'
import { ServiceSchema } from '@/app/components/seo/ServiceSchema'
import { EditorialHeadline } from '@/app/components/ui/EditorialHeadline'
import { FaqList } from '@/app/components/ui/FaqList'
import { PageShell } from '@/app/components/ui/PageShell'
import { SectionLabel } from '@/app/components/ui/SectionLabel'
import { PROJECTS } from '@/app/lib/projects'
import { SHARE_IMAGE } from '@/app/lib/site'

const PATH = '/services/nextjs-saas-development'
const TITLE = 'Next.js SaaS Development for Startups'
const DESCRIPTION =
  'Next.js SaaS development for startup founders: sign-in, billing, dashboards, data and deployment, built and shipped by one full-stack engineer.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    images: SHARE_IMAGE,
    title: `${TITLE} | Mussawar Hayat`,
    description: DESCRIPTION,
    url: PATH,
    type: 'website',
  },
  twitter: {
    images: SHARE_IMAGE,
    card: 'summary_large_image',
    title: `${TITLE} | Mussawar Hayat`,
    description: DESCRIPTION,
  },
  alternates: { canonical: PATH },
}

const BREADCRUMBS = [
  { name: 'Home', url: '/' },
  { name: 'Services', url: '/services' },
  { name: 'Next.js SaaS Development', url: PATH },
]

const AUDIENCE = [
  {
    title: 'You have an idea and need a first version',
    text: 'You know the customer and the problem. You need someone to turn that into a product people can sign up for and pay for.',
  },
  {
    title: 'Your prototype has to become a product',
    text: 'A no-code tool, a template or AI-generated code proved the demand. Now it needs real accounts, safe data access and code a team can extend.',
  },
  {
    title: 'You have customers but no in-house engineer',
    text: 'You want features, fixes and releases handled by one person who knows the whole codebase, without hiring full time yet.',
  },
] as const

const DELIVERABLES = [
  { title: 'Accounts and access', text: 'Sign-in, sessions, roles and team workspaces, with permission checks on the server for every request.' },
  { title: 'Billing', text: 'Stripe subscriptions or one-time payments, plan limits, and webhook handling that copes with repeated and late events.' },
  { title: 'Data layer', text: 'A PostgreSQL schema with Prisma, migrations, and queries scoped so one customer never sees the data of another.' },
  { title: 'Product screens', text: 'The customer dashboard and the core workflow, responsive and usable by keyboard and screen reader.' },
  { title: 'Admin panel', text: 'A private area where you can look up customers, manage plans and handle support without touching the database.' },
  { title: 'Deployment', text: 'Automated checks and releases to Vercel or your own server, with error monitoring and backups.' },
] as const

const STEPS = [
  { title: 'Scope', text: 'A call about your users, must-have features, budget and deadline. You get a written scope and estimate before agreeing to anything.' },
  { title: 'Plan', text: 'Data model, integrations, hosting and milestones, agreed before code is written.' },
  { title: 'Build', text: 'Short sprints. Each one ends with a preview link you can click through and comment on.' },
  { title: 'Launch', text: 'Testing, production release and a handover walkthrough. You own the code.' },
] as const

const ENGAGEMENTS = [
  { title: 'Fixed-price MVP', text: 'For a first version with a clear feature list. One quote and one timeline.' },
  { title: 'Hourly', text: 'For early products where priorities change from week to week.' },
  { title: 'Monthly retainer', text: 'For live products that need steady features, fixes and maintenance.' },
] as const

/** Builds that share parts with a SaaS product: Next.js front ends, accounts, payments and data. */
const RELATED_BUILDS = ['wiseguyz', 'newspress', 'auth-protected-apis', 'ecommerce-backend']
const relatedBuilds = PROJECTS.filter(({ slug }) => RELATED_BUILDS.includes(slug))

const GUIDES = [
  { href: '/blog/nextjs-16-saas-tutorial-prisma-typescript-2026', label: 'Next.js 16 SaaS tutorial with Prisma' },
  { href: '/blog/secure-server-actions-nextjs-16-auth-validation-dal', label: 'Secure Server Actions: auth and validation' },
  { href: '/blog/prisma-connection-exhaustion-nextjs-16-accelerate', label: 'Fixing too many Prisma connections' },
  { href: '/blog/passkeys-webauthn-nextjs-16-production-guide-2026', label: 'Adding passkeys to Next.js' },
] as const

const FAQS = [
  {
    question: 'How long does a SaaS MVP take?',
    answer:
      'A tightly scoped MVP often launches in 4 to 8 weeks. A fuller product with billing, roles and several integrations usually takes 8 to 16 weeks. You get a timeline for your own scope before work starts.',
  },
  {
    question: 'How much does it cost to build a SaaS with Next.js?',
    answer:
      'It depends on the feature list, the integrations and how much design is needed. After the first call you get a written estimate, and a fixed price if the scope is clear.',
  },
  {
    question: 'Can you take over an existing Next.js codebase?',
    answer:
      'Yes. Work starts with a review of authentication, data access, dependencies and deployment, so you know what is safe to build on and what should be fixed first.',
  },
  {
    question: 'Who owns the code?',
    answer: 'You do. The product lives in your repository and your hosting accounts, and the handover covers how to run and deploy it.',
  },
  {
    question: 'Why use Next.js for a SaaS product?',
    answer:
      'Marketing pages, the app and the API can live in one TypeScript codebase. Server rendering keeps public pages fast and crawlable, and a small team has fewer moving parts to maintain.',
  },
] as const

const SECTION = 'mt-24 md:mt-32'
const HEADING = 'max-w-3xl text-[clamp(1.6rem,3vw,2.5rem)] font-black uppercase leading-[1] tracking-[-0.02em] text-white'
const ITEM_TITLE = 'text-lg font-black uppercase tracking-tight text-white'
const ITEM_TEXT = 'mt-3 font-sans text-sm leading-relaxed text-white/70'

function CardGrid({ items, columns }: { items: readonly { title: string; text: string }[]; columns: string }) {
  return (
    <Stagger as="ul" className={`mt-10 grid grid-cols-1 gap-10 md:gap-8 ${columns}`}>
      {items.map(({ title, text }) => (
        <StaggerItem as="li" key={title} className="border-t border-white/15 pt-6">
          <h3 className={ITEM_TITLE}>{title}</h3>
          <p className={ITEM_TEXT}>{text}</p>
        </StaggerItem>
      ))}
    </Stagger>
  )
}

export default function NextjsSaasDevelopmentPage() {
  return (
    <>
      <BreadcrumbSchema items={BREADCRUMBS} />
      <ServiceSchema name="Next.js SaaS Development" description={DESCRIPTION} path={PATH} />
      <FAQSchema faqs={FAQS} />

      <PageShell>
        <EditorialHeadline as="h1" index="/saas" eyebrow="Services" aside="For startup founders" solid="Next.js SaaS" accent="Development">
          <p>
            I build SaaS products for startup founders: accounts, billing, dashboards, data and deployment in one TypeScript codebase. You
            work directly with the engineer who writes it.
          </p>
        </EditorialHeadline>

        <section className={SECTION}>
          <SectionLabel index="01">Who it is for</SectionLabel>
          <Reveal>
            <h2 className={HEADING}>Built for founders without an engineering team</h2>
          </Reveal>
          <CardGrid items={AUDIENCE} columns="md:grid-cols-3" />
        </section>

        <section className={SECTION}>
          <SectionLabel index="02">What you get</SectionLabel>
          <Reveal>
            <h2 className={HEADING}>What a SaaS build includes</h2>
          </Reveal>
          <CardGrid items={DELIVERABLES} columns="md:grid-cols-2 lg:grid-cols-3" />
        </section>

        <section className={SECTION}>
          <SectionLabel index="03">Process</SectionLabel>
          <Reveal>
            <h2 className={HEADING}>From first call to launch</h2>
          </Reveal>
          <CardGrid items={STEPS} columns="md:grid-cols-2 lg:grid-cols-4" />
        </section>

        <section className={SECTION}>
          <SectionLabel index="04">Engagement options</SectionLabel>
          <Reveal>
            <h2 className={HEADING}>Three ways to work together</h2>
          </Reveal>
          <CardGrid items={ENGAGEMENTS} columns="md:grid-cols-3" />
        </section>

        <section className={SECTION}>
          <SectionLabel index="05">Related work</SectionLabel>
          <Reveal>
            <h2 className={HEADING}>Case studies and guides</h2>
          </Reveal>
          <ul className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
            {relatedBuilds.map(({ slug, title, description }) => (
              <li key={slug} className="border-t border-white/15 pt-6">
                <h3 className={ITEM_TITLE}>
                  <Link href={`/portfolio/${slug}`} className="transition-colors hover:text-neon">
                    {title}
                  </Link>
                </h3>
                <p className={ITEM_TEXT}>{description}</p>
              </li>
            ))}
          </ul>
          <ul className="mt-12 flex flex-col items-start gap-2 font-sans text-sm md:text-base">
            {GUIDES.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="link-underline text-neon">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={SECTION}>
          <SectionLabel index="06">Questions</SectionLabel>
          <h2 className="sr-only">Questions about SaaS development</h2>
          <FaqList items={FAQS} />
        </section>

        <section className="mt-24 border-t border-white/10 pt-16 md:mt-32 md:pt-20">
          <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <h2 className={HEADING}>Tell me about your product</h2>
              <p className="mt-5 max-w-2xl font-sans text-base leading-relaxed text-white/70">
                Share what you are building, who it is for and when you need it. I reply within 24 hours on business days. For other work,
                see{' '}
                <Link href="/services" className="text-neon underline">
                  all development services
                </Link>
                .
              </p>
            </div>
            <Link href="/contact" className="btn-neon group/cta h-14 gap-3 rounded-full pl-7 pr-2 text-sm normal-case tracking-wide">
              Discuss your SaaS
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-neon transition-transform duration-300 group-hover/cta:rotate-45">
                <FiArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </Link>
          </Reveal>
        </section>
      </PageShell>
    </>
  )
}
