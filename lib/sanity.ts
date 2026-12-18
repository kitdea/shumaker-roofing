import { cache } from 'react'
import { toPlainText, type PortableTextBlock } from '@portabletext/react'
import { client as sanityClient } from '@/sanity/lib/client'
import { urlFor } from '@/lib/sanity-image'

// Portable Text body projection that resolves `internalLink` annotations. The
// annotation only stores a reference, so we attach the target's type and slug
// here; portable-text-link.tsx turns those into a relative href.
const richTextFields = `...,
      markDefs[]{
        ...,
        _type == "internalLink" => {
          "refType": reference->_type,
          "refSlug": reference->slug.current
        }
      }`

const bodyProjection = (field: string) => `${field}[]{
      ${richTextFields}
    }`

const splitSectionsProjection = `"splitSections": splitSection[]->{
      _id,
      splitTitle,
      splitDescription,
      splitImage,
      ${bodyProjection('splitDescriptionContent')}
    }`

// FAQ answers are rich text (`answerContent`) with a legacy plain-text
// `answer` fallback; both are projected so the render side can pick.
const faqItemsProjection = `faqItems[]{
      question,
      answer,
      answerContent[]{
        ${richTextFields}
      }
    }`

export type FaqItem = {
  question?: string
  /** Legacy plain-text answer. */
  answer?: string
  /** Rich-text answer; takes precedence over `answer` when it has blocks. */
  answerContent?: PortableTextBlock[]
}

/** An FAQ entry that has a question and at least one form of answer. */
export type ResolvedFaqItem = {
  question: string
  answerContent: PortableTextBlock[] | null
  /** Plain text of whichever answer form won — schema.org needs it unmarked up. */
  answerPlain: string
}

/**
 * Drops incomplete FAQ entries and resolves each answer to both its rich-text
 * form (for rendering) and a plain-text form (for FAQPage JSON-LD).
 */
export function resolveFaqItems(items: FaqItem[] | undefined): ResolvedFaqItem[] {
  return (items ?? []).flatMap((item) => {
    const question = item.question?.trim()
    if (!question) return []
    const rich = Array.isArray(item.answerContent) && item.answerContent.length > 0 ? item.answerContent : null
    const answerPlain = (rich ? toPlainText(rich) : item.answer ?? '').trim()
    if (!answerPlain) return []
    return [{ question, answerContent: rich, answerPlain }]
  })
}

/** schema.org `Question` entities for a FAQPage node's `mainEntity`. */
export function faqQuestionEntities(items: ResolvedFaqItem[]) {
  return items.map((faq) => ({
    '@type': 'Question',
    'name': faq.question,
    'acceptedAnswer': { '@type': 'Answer', 'text': faq.answerPlain },
  }))
}

export type SplitSectionItem = {
  id: string
  splitTitle: string
  splitDescription: string | null
  splitDescriptionContent: PortableTextBlock[] | null
  imageUrl: string | null
}

export function mapSplitSections(
  sections:
    | Array<{
        _id: string
        splitTitle?: string
        splitDescription?: string | null
        splitDescriptionContent?: PortableTextBlock[] | null
        splitImage?: unknown
      }>
    | undefined
): SplitSectionItem[] {
  return (sections ?? []).map((item) => {
    const rich =
      Array.isArray(item.splitDescriptionContent) && item.splitDescriptionContent.length > 0
        ? item.splitDescriptionContent
        : null
    return {
      id: item._id,
      splitTitle: item.splitTitle ?? '',
      splitDescription: item.splitDescription ?? null,
      splitDescriptionContent: rich,
      imageUrl: urlFor(item.splitImage) ?? null,
    }
  })
}

// ─── Services ─────────────────────────────────────────────────────────────────

export type ServiceSlugItem = {
  _id: string
  _updatedAt?: string
  title?: string
  menuTitle?: string
  slug?: { current?: string }
}

// Nav/footer label: the editor-controlled short name, falling back to the H1 title.
// Module-private on purpose - consumers go through fetchServiceMenuItems() so the
// fallback and the label ordering can never be forgotten at a call site.
function serviceMenuLabel(item: Pick<ServiceSlugItem, 'title' | 'menuTitle'>): string {
  return (item.menuTitle ?? '').trim() || (item.title ?? '').trim()
}

// Lean projection for nav/footer/sitemap/location lookups that only need the slug
// (plus menuTitle, so the nav/footer menu builds from this one cached query).
export const fetchServiceSlugs = cache(async function fetchServiceSlugs(): Promise<ServiceSlugItem[]> {
  return sanityClient.fetch(`*[_type == "services"]{
    _id,
    _updatedAt,
    title,
    menuTitle,
    slug
  } | order(title asc)`)
})

export type ServiceMenuItem = { label: string; href: string }

// Single source of truth for the Services nav dropdown and the footer list:
// editor label resolved, href built, sorted by the label actually rendered.
export const fetchServiceMenuItems = cache(async function fetchServiceMenuItems(): Promise<ServiceMenuItem[]> {
  const items = await fetchServiceSlugs()
  return items
    .map((item) => ({
      label: serviceMenuLabel(item),
      href: `/services/${item.slug?.current ?? ''}`,
    }))
    .sort((a, b) => a.label.localeCompare(b.label))
})

export type ServiceListItem = ServiceSlugItem & {
  excerpt?: string
}

export const fetchServicesForListing = cache(async function fetchServicesForListing(): Promise<ServiceListItem[]> {
  return sanityClient.fetch(`*[_type == "services"]{
    _id,
    _updatedAt,
    title,
    slug,
    "excerpt": servicesContent[0].children[0].text
  } | order(title asc)`)
})

export const fetchServiceBySlug = cache(async function fetchServiceBySlug(slug: string) {
  return sanityClient.fetch(`*[_type == "services" && slug.current == $slug][0]{
    _id,
    title,
    slug,
    ${bodyProjection('servicesContent')},
    ${bodyProjection('additionalContent')},
    servicesImage,
    ${splitSectionsProjection},
    ${faqItemsProjection},
    seo
  }`, { slug })
})

// ─── Hero Banner ──────────────────────────────────────────────────────────────

export const fetchHeroBanner = cache(async function fetchHeroBanner() {
  const banner = await sanityClient.fetch(`*[_type == "heroBanner"][0]{
    heading,
    subheading,
    tagline,
    bodyText,
    phoneNumber,
    buttonText,
    buttonLink,
    backgroundImage
  }`)
  if (!banner) return null
  return {
    heading: banner.heading as string | undefined,
    subheading: banner.subheading as string | undefined,
    tagline: banner.tagline as string | undefined,
    bodyText: banner.bodyText as string | undefined,
    phoneNumber: banner.phoneNumber as string | undefined,
    buttonText: banner.buttonText as string | undefined,
    buttonLink: banner.buttonLink as string | undefined,
    backgroundImageUrl: urlFor(banner.backgroundImage),
  }
})

// ─── Certification Badges ─────────────────────────────────────────────────────

export const fetchCertificationBadges = cache(async function fetchCertificationBadges() {
  const badges = await sanityClient.fetch(`*[_type == "certificationBadge"] | order(displayOrder asc){
    _id,
    badgeName,
    logoImage,
    displayOrder
  }`)
  return (badges as Array<{ _id: string; badgeName?: string; logoImage?: unknown }>)
    .map((b) => {
      const logoUrl = urlFor(b.logoImage)
      if (!logoUrl) return null
      return { id: b._id, name: b.badgeName ?? '', logoUrl }
    })
    .filter((b): b is { id: string; name: string; logoUrl: string } => b !== null)
})

// ─── Project Slides ───────────────────────────────────────────────────────────

export const fetchProjectSlides = cache(async function fetchProjectSlides() {
  const slides = await sanityClient.fetch(`*[_type == "projectSlide"] | order(displayOrder asc){
    _id,
    title,
    image,
    displayOrder
  }`)
  return (slides as Array<{ _id: string; title?: string; image?: unknown }>)
    .map((s) => {
      const src = urlFor(s.image)
      if (!src) return null
      return { id: s._id, src, alt: s.title ?? 'Roofing project', caption: s.title ?? '' }
    })
    .filter((s): s is { id: string; src: string; alt: string; caption: string } => s !== null)
})

// ─── Job Postings ─────────────────────────────────────────────────────────────

export const fetchJobPostings = cache(async function fetchJobPostings() {
  const postings = await sanityClient.fetch(`*[_type == "jobPosting" && isActive == true] | order(datePosted desc){
    _id,
    title,
    department,
    employmentType,
    location,
    description,
    requirements,
    datePosted
  }`)
  return (postings as Array<{
    _id: string
    title?: string
    department?: string
    employmentType?: string
    location?: string
    description?: string
    requirements?: string[]
    datePosted?: string
  }>).map((p) => ({
    id: p._id,
    title: p.title ?? '',
    department: p.department ?? '',
    type: p.employmentType ?? 'Full-Time',
    location: p.location ?? '',
    description: p.description ?? '',
    requirements: p.requirements ?? [],
    // Deliberately no fallback: a made-up date (e.g. today) would make the JobPosting
    // look freshly posted on every revalidate. Postings without a date are skipped in JSON-LD.
    datePosted: p.datePosted,
  }))
})

// ─── Team Members ─────────────────────────────────────────────────────────────

export const fetchTeamMembers = cache(async function fetchTeamMembers() {
  const members = await sanityClient.fetch(`*[_type == "teamMember"] | order(displayOrder asc){
    _id,
    fullName,
    jobPosition,
    teamThumbnail,
    teamInfo,
    email,
    socialMedia,
    phoneNumber,
    salesmanTag,
    retired
  }`)
  return (members as Array<{
    _id: string
    fullName?: string
    jobPosition?: string
    teamThumbnail?: unknown
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    teamInfo?: any
    email?: string
    socialMedia?: string
    phoneNumber?: string
    salesmanTag?: string
    retired?: boolean
  }>).map((m) => ({
    id: m._id,
    name: m.fullName || 'Team Member',
    role: m.jobPosition || 'Staff',
    img: urlFor(m.teamThumbnail) ?? '',
    teamInfo: m.teamInfo,
    email: m.email,
    socialMedia: m.socialMedia,
    phoneNumber: m.phoneNumber,
    salesmanTag: m.salesmanTag,
    retired: m.retired ?? false,
  }))
})

// ─── Authors ──────────────────────────────────────────────────────────────────

export type AuthorRef = {
  _id: string
  name?: string
  slug?: string
  jobTitle?: string
  photo?: unknown
  shortBio?: string
  credentials?: string
  expertise?: string[]
  sameAs?: string[]
  email?: string
}

// Reusable projection for the author reference embedded in blog queries.
const authorRefProjection = `authorRef->{
      _id,
      name,
      "slug": slug.current,
      jobTitle,
      photo,
      shortBio,
      credentials,
      expertise,
      sameAs,
      email
    }`

// Normalized author shape for rendering. Always returns a name; prefers the
// referenced author document and falls back to the legacy string field.
export type ResolvedAuthor = {
  name: string
  slug: string | null
  jobTitle: string | null
  imageUrl: string | null
  shortBio: string | null
  credentials: string | null
  expertise: string[]
  sameAs: string[]
  email: string | null
}

export function resolveAuthor(post: { authorRef?: AuthorRef | null; author?: string }): ResolvedAuthor {
  const ref = post.authorRef
  return {
    name: ref?.name || post.author || 'Shumaker Team',
    slug: ref?.slug ?? null,
    jobTitle: ref?.jobTitle ?? null,
    imageUrl: urlFor(ref?.photo) ?? null,
    shortBio: ref?.shortBio ?? null,
    credentials: ref?.credentials ?? null,
    expertise: ref?.expertise ?? [],
    sameAs: (ref?.sameAs ?? []).filter(Boolean),
    email: ref?.email ?? null,
  }
}

export type AuthorDoc = AuthorRef & {
  _updatedAt?: string
  bio?: unknown
  displayOrder?: number
}

export const fetchAllAuthors = cache(async function fetchAllAuthors(): Promise<AuthorDoc[]> {
  return sanityClient.fetch(`*[_type == "author"] | order(displayOrder asc, name asc){
    _id,
    _updatedAt,
    name,
    "slug": slug.current,
    jobTitle,
    photo,
    shortBio,
    credentials,
    expertise,
    sameAs,
    email,
    displayOrder
  }`)
})

export const fetchAuthorSlugs = cache(async function fetchAuthorSlugs() {
  return sanityClient.fetch(`*[_type == "author" && defined(slug.current)]{ "slug": slug.current }`)
})

export const fetchAuthorBySlug = cache(async function fetchAuthorBySlug(slug: string): Promise<AuthorDoc | null> {
  return sanityClient.fetch(`*[_type == "author" && slug.current == $slug][0]{
    _id,
    _updatedAt,
    name,
    "slug": slug.current,
    jobTitle,
    photo,
    shortBio,
    bio,
    credentials,
    expertise,
    sameAs,
    email
  }`, { slug })
})

// ─── Blog ─────────────────────────────────────────────────────────────────────

export type BlogListItem = {
  _id: string
  _createdAt?: string
  _updatedAt?: string
  title?: string
  slug?: { current: string }
  publishedDate?: string
  featuredImage?: unknown
  categories?: string[]
  authorRef?: AuthorRef | null
  author?: string
  excerpt?: string
}

export const fetchAllBlogPosts = cache(async function fetchAllBlogPosts(): Promise<BlogListItem[]> {
  return sanityClient.fetch(`*[_type == "blog"] | order(publishedDate desc){
    _id,
    _createdAt,
    _updatedAt,
    title,
    slug,
    publishedDate,
    featuredImage,
    categories,
    ${authorRefProjection},
    author,
    excerpt
  }`)
})

export const fetchBlogPostBySlug = cache(async function fetchBlogPostBySlug(slug: string) {
  return sanityClient.fetch(`*[_type == "blog" && slug.current == $slug][0]{
    _id,
    _createdAt,
    _updatedAt,
    title,
    slug,
    publishedDate,
    featuredImage,
    categories,
    ${authorRefProjection},
    author,
    excerpt,
    ${bodyProjection('content')},
    ${faqItemsProjection},
    ${splitSectionsProjection},
    seo
  }`, { slug })
})

export const fetchAllBlogSlugs = cache(async function fetchAllBlogSlugs() {
  return sanityClient.fetch(`*[_type == "blog"]{ "slug": slug.current }`)
})

// Posts written by a given author (by author slug), newest first. Lean projection
// for the author archive page card grid.
export const fetchPostsByAuthorSlug = cache(async function fetchPostsByAuthorSlug(slug: string): Promise<BlogListItem[]> {
  return sanityClient.fetch(`*[_type == "blog" && authorRef->slug.current == $slug] | order(publishedDate desc){
    _id,
    _updatedAt,
    title,
    slug,
    publishedDate,
    featuredImage,
    categories,
    excerpt
  }`, { slug })
})

// ─── Locations (Service Areas) ────────────────────────────────────────────────

export type LocationListItem = {
  _id: string
  _updatedAt?: string
  cityName?: string
  slug?: string
  state?: string
  fullLocationName?: string
  isActive?: boolean
}

export const fetchAllLocations = cache(async function fetchAllLocations(): Promise<LocationListItem[]> {
  return sanityClient.fetch(`*[_type == "location" && isActive == true]{
    _id,
    _updatedAt,
    cityName,
    "slug": slug.current,
    state,
    fullLocationName,
    isActive
  } | order(cityName asc)`)
})

export type LocationDetail = {
  _id: string
  cityName?: string
  slug?: string
  state?: string
  fullLocationName?: string
  isActive?: boolean
  heroHeadline?: string
  introText?: string
  introContent?: unknown[]
  servicesOffered?: string[]
  faqItems?: FaqItem[]
  phoneNumber?: string
  latitude?: number
  longitude?: number
  seo?: { seoDescription?: string; featuredImage?: unknown }
}

export const fetchLocationBySlug = cache(async function fetchLocationBySlug(slug: string): Promise<LocationDetail | null> {
  return sanityClient.fetch(`*[_type == "location" && slug.current == $slug][0]{
    _id,
    cityName,
    "slug": slug.current,
    state,
    fullLocationName,
    isActive,
    heroHeadline,
    introText,
    ${bodyProjection('introContent')},
    servicesOffered,
    ${faqItemsProjection},
    phoneNumber,
    latitude,
    longitude,
    seo
  }`, { slug })
})
