import { EPISODES } from '@/lib/episodes'
import { NOTES, notePath } from '@/lib/notes'
import type { PagePath } from '@/lib/seo'
import { HOME_DESCRIPTION, SITE_URL } from '@/lib/site'

const ORG_ID = `${SITE_URL}/#organization`

function watchUrl(youtubeId: string) {
  return `https://www.youtube.com/watch?v=${youtubeId}`
}

export function homeSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: 'Change My Trajectory',
        url: SITE_URL,
        sameAs: ['https://www.youtube.com/@PaperMillionaire'],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Change My Trajectory',
        description: HOME_DESCRIPTION,
        publisher: { '@id': ORG_ID },
      },
    ],
  }
}

export function breadcrumbSchema(name: string, path: Exclude<PagePath, '/'>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_URL}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name,
        item: `${SITE_URL}${path}`,
      },
    ],
  }
}

export function notesIndexSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}/notes#blog`,
        name: 'Notes',
        description: 'Written notes from the $100K paper experiment.',
        url: `${SITE_URL}/notes`,
        publisher: { '@id': ORG_ID },
        blogPost: NOTES.map((note) => ({
          '@type': 'BlogPosting',
          headline: note.title,
          datePublished: note.date,
          description: note.description,
          url: `${SITE_URL}${notePath(note.slug)}`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Notes',
            item: `${SITE_URL}/notes`,
          },
        ],
      },
    ],
  }
}

export function noteSchema({
  title,
  description,
  path,
  datePublished,
}: {
  title: string
  description: string
  path: '/notes/2026-recap' | '/notes/2027-plan'
  datePublished: string
}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: title,
        datePublished,
        dateModified: datePublished,
        description,
        url: `${SITE_URL}${path}`,
        mainEntityOfPage: `${SITE_URL}${path}`,
        author: {
          '@type': 'Person',
          name: 'John',
        },
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Notes',
            item: `${SITE_URL}/notes`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: title,
            item: `${SITE_URL}${path}`,
          },
        ],
      },
    ],
  }
}

export function episodesSchema() {
  const episodes = [...EPISODES].reverse()

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}/episodes#blog`,
        name: 'The Archive',
        description: 'Every episode of the $100K experiment, in order.',
        url: `${SITE_URL}/episodes`,
        publisher: { '@id': ORG_ID },
        blogPost: episodes.map((ep) => ({
          '@type': 'BlogPosting',
          headline: ep.title,
          datePublished: ep.date,
          description: ep.description,
          url: watchUrl(ep.youtubeId),
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/episodes#list`,
        name: 'The Archive',
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        numberOfItems: episodes.length,
        itemListElement: episodes.map((ep, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: ep.title,
          url: watchUrl(ep.youtubeId),
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Episodes',
            item: `${SITE_URL}/episodes`,
          },
        ],
      },
    ],
  }
}
