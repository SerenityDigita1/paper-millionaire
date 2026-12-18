import type { Metadata } from 'next'
import { HOME_DESCRIPTION, HOME_TITLE } from '@/lib/site'

export type PagePath =
  | '/'
  | '/portfolio'
  | '/episodes'
  | '/books'
  | '/disclaimer'
  | '/notes'
  | '/notes/2026-recap'
  | '/notes/2027-plan'

export const shareImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Paper Millionaire: The $100K Experiment. Paper trades only, not financial advice.',
}

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string
  description: string
  path: PagePath
  absoluteTitle?: boolean
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | Paper Millionaire`
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: 'Change My Trajectory',
      type: 'website',
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [shareImage.url],
    },
  }
}

export const homeMetadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: '/',
  absoluteTitle: true,
})
