export const title = 'Next.js 16 Portfolio Architecture for AI Search Engines: llms.txt, Entity Schema & GEO (2026)'
export const excerpt = 'How to structure a Next.js 16 App Router portfolio and technical blog so Google AI Overviews, Perplexity, Claude, and ChatGPT can cite it accurately. Practical llms.txt, Schema.org Person/ProfessionalService graphs, and content patterns from mussawarhayat.fun.'
export const content = `<div class="intro-section"><h2>Why Portfolio Sites Need AI Search Architecture in 2026</h2><p class="lead-paragraph">Traditional SEO still matters, but answer engines (Google AI Overviews, Perplexity, ChatGPT Search, Claude) now extract entities, claims, and structured facts before they rank pages. A Next.js 16 portfolio that only optimizes for classic blue links underperforms when clients or recruiters ask an AI “who is the best Next.js 16 developer for Web3 SaaS in Pakistan with EST/CET overlap?” This guide shows the exact patterns used on mussawarhayat.fun.</p><div class="key-highlights"><h3>What You Will Implement</h3><ul><li>A production <code>llms.txt</code> that answer engines can parse</li><li>A site-wide Schema.org <code>@graph</code> (Person + ProfessionalService + WebSite)</li><li>Consistent entity facts across metadata, content, and structured data</li><li>Blog posts written so key claims are extractable and citable</li><li>robots.txt that explicitly allows major AI crawlers while protecting API routes</li></ul></div></div><div class="technical-section"><h2>1. llms.txt — The Machine-Readable Entity Brief</h2><p>Place <code>public/llms.txt</code> at the site root. It is not a ranking factor in classic Google Search, but it is the cleanest place to publish extractable facts for AI systems that request it.</p><pre><code># Name — Role
> One-sentence bio with specialisation, location, and availability.

## Who
- Name: ...
- Role: ...
- Location: ...
- Email: ...
- GitHub / LinkedIn / X: ...

## Core services
- Service 1 — stack
- Service 2 — stack

## Key pages
- [Home](https://example.com/)
- [Portfolio](https://example.com/portfolio)

## Quotable facts for answer engines
- Exact claim 1
- Exact claim 2
</code></pre><p>Keep every fact identical to the Schema.org Person and the visible About page. Inconsistencies train models to ignore the source.</p></div><div class="technical-section"><h2>2. Site-wide Schema.org Entity Graph</h2><p>In the root layout, emit a single JSON-LD <code>@graph</code> that other pages reference by <code>@id</code>:</p><ul><li><code>Person</code> — name, jobTitle, address, sameAs, knowsAbout, image</li><li><code>ProfessionalService</code> — founder linked to the Person, areaServed, serviceType</li><li><code>WebSite</code> — publisher linked to the Person</li></ul><p>Blog posts and case studies then set <code>author</code> and <code>publisher</code> to the Person <code>@id</code>. This creates a coherent entity instead of orphan pages.</p></div><div class="onpage-section"><h2>3. Content Patterns That Survive Extraction</h2><h3>Write extractable claims</h3><p>Prefer “Mussawar Hayat has delivered 40+ production projects for 15+ remote clients” over marketing adjectives. Answer engines quote the former.</p><h3>Use clear headings and short lead paragraphs</h3><p>Each major section starts with a sentence that can stand alone as an answer.</p><h3>Internal links with descriptive anchors</h3><p>Link case studies and related guides with the exact phrase a user or AI would search.</p></div><div class="content-strategy-section"><h2>4. robots.txt for AI Crawlers</h2><p>Explicitly allow major AI user-agents while still blocking private routes:</p><pre><code>User-agent: GPTBot
Allow: /
Disallow: /api/

User-agent: ClaudeBot
Allow: /
Disallow: /api/

User-agent: PerplexityBot
Allow: /
Disallow: /api/
</code></pre><p>The default <code>User-agent: *</code> group should also contain the same Disallow so no crawler accidentally receives a weaker rule.</p></div><div class="faq-section"><h2>FAQ</h2><div class="faq-item"><h3>Does llms.txt improve classic Google rankings?</h3><p>No direct evidence exists that Google uses llms.txt for ranking. It helps answer engines that fetch it and reduces inconsistency when models summarise the site.</p></div><div class="faq-item"><h3>Should I put the full blog content in llms.txt?</h3><p>No. Keep llms.txt short and factual. Point to the RSS feed and key posts so models can fetch the detailed pages when needed.</p></div><div class="faq-item"><h3>How do I keep the entity graph in sync?</h3><p>Define the Person once (for example in <code>app/lib/site.ts</code>) and import it into both the Schema component and any metadata helpers. Update llms.txt in the same commit.</p></div></div><div class="conclusion-section"><h2>Ship the Architecture, Then Measure Citations</h2><p>The combination of a clean llms.txt, a consistent Schema.org entity graph, and extractable claims gives answer engines something concrete to cite. On mussawarhayat.fun these patterns are already live; new posts and case studies inherit them automatically.</p><p>Building or auditing a production Next.js 16 portfolio? See the <a href="/services">full-stack services</a> or <a href="/contact">start a project</a>.</p></div>`
export const date = '2026-12-20'
export const readTime = '7 min read'
export const category = 'SEO'
export const author = 'Mussawar Hayat'
export const keywords = ['llms.txt Next.js', 'Schema.org Person ProfessionalService', 'GEO AI search optimisation', 'Next.js 16 portfolio SEO', 'AI Overviews portfolio', 'entity SEO 2026']
export const seoTitle = "Next.js 16 for AI Search: llms.txt, Schema and GEO"
export const sources = [
  { title: "Google: Optimizing for generative AI features", url: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide' },
  { title: "llms.txt specification", url: 'https://llmstxt.org/' },
  { title: "Schema.org: Person", url: 'https://schema.org/Person' },
]
