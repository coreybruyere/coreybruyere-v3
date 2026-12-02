import { defineCollection, reference } from 'astro:content'
import { glob, file } from 'astro/loaders'
import { z } from 'astro/zod'

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      publishDate: z.coerce.date(),
      metaDescription: z.string().optional(),
      tags: z.array(reference('tags')).default([]),
      heroImage: image().optional(),
      heroImageAlt: z.string().optional(),
    }),
})

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      publishDate: z.coerce.date(),
      metaDescription: z.string().optional(),
      tags: z.array(reference('tags')).default([]),
      heroImage: image(),
      heroImageAlt: z.string().optional(),
    }),
})

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    metaDescription: z.string().optional(),
  }),
})

const tags = defineCollection({
  loader: file('./src/content/tags.json'),
  schema: z.object({ title: z.string() }),
})

const home = defineCollection({
  loader: glob({ pattern: 'index.md', base: './src/content/home' }),
  schema: z.object({
    preHeading: z.string(),
    heading: z.string(),
    workSectionCtaText: z.string(),
    workSectionCtaHref: z.string(),
  }),
})

export const collections = { posts, work, pages, tags, home }
