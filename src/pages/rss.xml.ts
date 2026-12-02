import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { getPosts, excerpt } from '../lib/content'
import { site } from '../lib/site'

export async function GET(context: APIContext) {
  const posts = await getPosts()
  return rss({
    title: site.title,
    description: site.description,
    site: context.site!,
    trailingSlash: true,
    items: posts.map(post => ({
      title: post.data.title,
      pubDate: post.data.publishDate,
      description: post.data.metaDescription ?? excerpt(post.body, 160),
      link: `/${post.id}/`,
    })),
  })
}
