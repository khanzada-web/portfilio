import fs from 'fs'
import path from 'path'

export interface PostSource {
  title: string
  url: string
}

export interface BlogPost {
  title: string
  /** Short title for search results; the page heading keeps the full one. */
  seoTitle: string
  sources: PostSource[]
  excerpt: string
  content: string
  date: string
  readTime: string
  category: string
  author: string
  keywords: string[]
  slug: string
}

const CONTENT_DIR = path.join(process.cwd(), 'app/blog/content')

/** Average adult reading speed for technical prose, words per minute. */
const WORDS_PER_MINUTE = 230

/**
 * Reading time from the article's own word count (HTML tags and inline JSON-LD stripped),
 * so the label always matches what is actually on the page.
 */
export function readingTime(html: string): string {
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
  const words = text.split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min read`
}

/**
 * Returns every .ts file slug in app/blog/content/ (filename without extension).
 * Runs at build time / server only.
 */
export function getAllSlugs(): string[] {
  if (!fs.existsSync(CONTENT_DIR)) return []
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith('.ts') && !file.startsWith('_') && !file.startsWith('.'))
    .map((file) => file.replace(/\.ts$/, ''))
}

/**
 * Dynamically import a single post module by slug.
 */
export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    // Dynamic import relative to this file's location at build time
    const mod = await import(`../content/${slug}`)
    if (!mod.title || !mod.content) return null
    return {
      title: mod.title,
      seoTitle: mod.seoTitle ?? mod.title,
      sources: Array.isArray(mod.sources) ? mod.sources : [],
      excerpt: mod.excerpt ?? '',
      content: mod.content,
      date: mod.date ?? '1970-01-01',
      readTime: readingTime(mod.content),
      category: mod.category ?? 'Full-Stack',
      author: mod.author ?? 'Mussawar Hayat',
      keywords: Array.isArray(mod.keywords) ? mod.keywords : [],
      slug,
    }
  } catch {
    return null
  }
}

/**
 * Load all posts and sort newest first.
 */
export async function getAllPosts(): Promise<BlogPost[]> {
  const slugs = getAllSlugs()
  const posts = await Promise.all(slugs.map((slug) => getPostBySlug(slug)))
  return posts
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => b.date.localeCompare(a.date))
}

/**
 * Related posts: the next `limit` posts in a ring ordered by category, then date. Neighbours
 * mostly share a category, and every post is linked from exactly `limit` others, so none
 * depends on the blog index alone to be found.
 */
export async function getRelatedPosts(
  currentSlug: string,
  limit = 3
): Promise<BlogPost[]> {
  const ring = (await getAllPosts()).sort((a, b) => a.category.localeCompare(b.category))
  const start = ring.findIndex((p) => p.slug === currentSlug)
  const others = [...ring.slice(start + 1), ...ring.slice(0, Math.max(start, 0))]
  return others.slice(0, limit)
}
