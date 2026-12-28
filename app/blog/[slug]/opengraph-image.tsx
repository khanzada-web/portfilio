import { notFound } from 'next/navigation'
import { renderPostCard, SHARE_CARD_SIZE } from '@/app/lib/share-card'
import { getAllSlugs, getPostBySlug } from '../lib/posts'

export const alt = 'Article title card by Mussawar Hayat'
export const size = SHARE_CARD_SIZE
export const contentType = 'image/png'

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()
  return renderPostCard({ title: post.seoTitle, category: post.category })
}
