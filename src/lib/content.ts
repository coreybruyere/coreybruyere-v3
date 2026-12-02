import { getCollection, type CollectionEntry } from 'astro:content'

export type Post = CollectionEntry<'posts'>

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts')
  return posts.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf())
}

export async function getWork() {
  const work = await getCollection('work')
  return work.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf())
}

// Dates are stored as plain YYYY-MM-DD, so format in UTC to avoid off-by-one days.
export function formatDate(date: Date, month: 'short' | 'long' = 'short') {
  return date.toLocaleDateString('en-US', { month, day: '2-digit', year: 'numeric', timeZone: 'UTC' })
}

export const isoDate = (date: Date) => date.toISOString().slice(0, 10)

// Plain-text excerpt from a Markdown body (matches v3's remark excerpt closely enough).
export function excerpt(markdown = '', length = 180) {
  const text = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_`>~]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (text.length <= length) return text
  return text.slice(0, text.lastIndexOf(' ', length)).replace(/[.,;:!?-]+$/, '') + '…'
}
