// One-off migration: Contentful (v3 content model) -> Markdown files in this repo.
//
// Usage:
//   CONTENTFUL_SPACE_ID=... CONTENTFUL_ACCESS_TOKEN=... pnpm migrate:contentful
//
// Writes:
//   src/content/posts/<slug>.md      (+ images/ for hero images)
//   src/content/work/<slug>.md       (+ images/ for hero images)
//   src/content/pages/<slug>.md
//   src/content/home/index.md
//   src/content/tags.json
//   public/images/content/*          (images referenced inside Markdown bodies)
//
// Re-running overwrites those files, so only run it again if Contentful is
// still the source of truth.
import { mkdir, writeFile, rm } from 'node:fs/promises'
import path from 'node:path'

const { CONTENTFUL_SPACE_ID: space, CONTENTFUL_ACCESS_TOKEN: token } = process.env
if (!space || !token) {
  console.error('Set CONTENTFUL_SPACE_ID and CONTENTFUL_ACCESS_TOKEN.')
  process.exit(1)
}

const root = path.resolve(import.meta.dirname, '..')
const contentDir = path.join(root, 'src/content')
const bodyImageDir = path.join(root, 'public/images/content')

async function api(contentType) {
  const url = new URL(`https://cdn.contentful.com/spaces/${space}/environments/master/entries`)
  url.search = new URLSearchParams({ content_type: contentType, limit: '1000', include: '2' })
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } })
  if (!res.ok) throw new Error(`${contentType}: ${res.status} ${await res.text()}`)
  return res.json()
}

async function download(url, dest) {
  const res = await fetch(url.startsWith('//') ? `https:${url}` : url)
  if (!res.ok) throw new Error(`download ${url}: ${res.status}`)
  await mkdir(path.dirname(dest), { recursive: true })
  await writeFile(dest, Buffer.from(await res.arrayBuffer()))
}

const safe = name => name.toLowerCase().replace(/[^a-z0-9.]+/g, '-').replace(/^-+|-+$/g, '')
const isoDate = d => (d ? d.slice(0, 10) : undefined)

// Frontmatter values are written as JSON, which is valid YAML.
function frontmatter(data) {
  const lines = Object.entries(data)
    .filter(([, v]) => v !== undefined && v !== null && !(Array.isArray(v) && !v.length))
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
  return `---\n${lines.join('\n')}\n---\n`
}

// Images inside Markdown bodies point at the Contentful CDN; copy them local.
const ctfUrl = /(?:https?:)?\/\/(?:images|downloads|assets|videos)\.ctfassets\.net\/[^\s"'()<>]+/g
async function localizeBody(body = '') {
  let out = body
  for (const raw of new Set(body.match(ctfUrl) ?? [])) {
    const clean = raw.split('?')[0]
    const [, , assetId, , file] = new URL(clean.startsWith('//') ? `https:${clean}` : clean).pathname.split('/')
    const name = `${assetId.slice(0, 8)}-${safe(decodeURIComponent(file))}`
    await download(clean, path.join(bodyImageDir, name))
    out = out.split(raw).join(`/images/content/${name}`)
  }
  return out.trim() + '\n'
}

function linker(includes = {}) {
  const assets = new Map((includes.Asset ?? []).map(a => [a.sys.id, a]))
  const entries = new Map((includes.Entry ?? []).map(e => [e.sys.id, e]))
  return {
    asset: link => (link ? assets.get(link.sys.id) : undefined),
    tagSlugs: links => (links ?? []).map(l => entries.get(l.sys.id)?.fields.slug).filter(Boolean),
  }
}

async function heroImage(asset, dir, slug) {
  if (!asset?.fields?.file) return undefined
  const name = `${slug}-${safe(asset.fields.file.fileName)}`
  await download(asset.fields.file.url, path.join(dir, 'images', name))
  return { src: `./images/${name}`, alt: asset.fields.title ?? '' }
}

async function writeCollection(type, folder, toFrontmatter) {
  const data = await api(type)
  const link = linker(data.includes)
  const dir = path.join(contentDir, folder)
  await rm(dir, { recursive: true, force: true })
  await mkdir(dir, { recursive: true })
  for (const item of data.items) {
    const f = item.fields
    const fm = await toFrontmatter(f, link, dir)
    await writeFile(path.join(dir, `${f.slug}.md`), frontmatter(fm) + '\n' + (await localizeBody(f.body)))
  }
  console.log(`${folder}: ${data.items.length}`)
}

await rm(bodyImageDir, { recursive: true, force: true })

await writeCollection('post', 'posts', async (f, link, dir) => {
  const hero = await heroImage(link.asset(f.heroImage), dir, f.slug)
  return {
    title: f.title,
    publishDate: isoDate(f.publishDate),
    metaDescription: f.metaDescription?.trim(),
    tags: link.tagSlugs(f.tags),
    heroImage: hero?.src,
    heroImageAlt: hero?.alt,
  }
})

await writeCollection('work', 'work', async (f, link, dir) => {
  const hero = await heroImage(link.asset(f.heroImage), dir, f.slug)
  return {
    title: f.title,
    publishDate: isoDate(f.publishDate),
    metaDescription: f.metaDescription?.trim(),
    tags: link.tagSlugs(f.tags),
    heroImage: hero?.src,
    heroImageAlt: hero?.alt,
  }
})

await writeCollection('page', 'pages', async f => ({
  title: f.title,
  metaDescription: f.metaDescription?.trim(),
}))

const tags = await api('tag')
await writeFile(
  path.join(contentDir, 'tags.json'),
  JSON.stringify(tags.items.map(t => ({ id: t.fields.slug, title: t.fields.title })), null, 2) + '\n'
)
console.log(`tags: ${tags.items.length}`)

const [home] = (await api('homePage')).items
await mkdir(path.join(contentDir, 'home'), { recursive: true })
await writeFile(
  path.join(contentDir, 'home/index.md'),
  frontmatter({
    preHeading: home.fields.preHeading,
    heading: home.fields.heading,
    workSectionCtaText: home.fields.workSectionCtaText,
    workSectionCtaHref: home.fields.workSectionCtaHref,
  }) + '\n' + (await localizeBody(home.fields.aboutBody))
)
console.log('home: 1')
