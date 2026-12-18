import Link from 'next/link'
import Affiliate from '@/components/Affiliate'
import JsonLd from '@/components/JsonLd'
import Placeholder from '@/components/Placeholder'
import { breadcrumbSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Books',
  description:
    'Books and desk tools linked from the $100K experiment, reviewed December 14, 2026. Paper trades only, not financial advice.',
  path: '/books',
})

const books = [
  {
    search: 'The Psychology of Money Morgan Housel',
    title: 'The Psychology of Money',
    body: 'Morgan Housel on why people panic-sell. The reminder we come back to when a week goes against us.',
  },
  {
    search: 'The Intelligent Investor Benjamin Graham',
    title: 'The Intelligent Investor',
    body: "Benjamin Graham's margin of safety — the framework behind how we size a thesis, not a hot take.",
  },
]

const desk = [
  {
    search: 'trading journal notebook',
    title: 'A trading journal notebook',
    body: "Every decision written down before the market opens. If it isn't in the journal, it didn't happen.",
  },
  {
    search: '24 inch computer monitor',
    title: 'A second monitor',
    body: 'Charts on one screen, the thesis on the other. Nothing fancy — just room to think.',
  },
]

function Pick({
  search,
  title,
  body,
  heading,
}: {
  search: string
  title: string
  body: string
  heading: 'h2' | 'h3'
}) {
  const Title = heading
  return (
    <article className="bg-card border border-white/10 rounded-lg p-6">
      <Title className="text-white font-bold mb-2">
        <Affiliate search={search}>{title}</Affiliate>
      </Title>
      <p className="text-white/50 text-sm leading-relaxed">{body}</p>
    </article>
  )
}

export default function BooksPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <JsonLd data={breadcrumbSchema('Books', '/books')} />
      <p className="text-gold font-mono text-xs tracking-widest uppercase mb-4">Reading</p>
      <h1 className="text-4xl font-bold text-white mb-4">Books</h1>
      <p className="text-white/50 text-sm leading-relaxed mb-8">
        Reviewed December 14, 2026. These are the same books and desk tools
        linked on the homepage. A new title lands here only after it has
        actually been used on the desk.
      </p>

      <aside className="border border-white/10 rounded-lg p-5 mb-10">
        <h2 className="text-white font-bold text-sm mb-2">What changed in this review</h2>
        <p className="text-white/60 text-sm leading-relaxed">
          The shelf is still four links: two books, a journal, and a second
          monitor. Each link is an Amazon search for that item, with the site
          affiliate tag. Prices and ASINs stay off this page.
        </p>
        <Placeholder>
          [JOHN: add a book you finished after August 2026, or delete this block]
        </Placeholder>
        <p className="text-white/40 text-xs font-mono mt-4">
          Year-end notes:{' '}
          <Link href="/notes/2026-recap" className="text-gold hover:underline">
            2026 recap
          </Link>
          {' · '}
          <Link href="/notes/2027-plan" className="text-gold hover:underline">
            2027 plan
          </Link>
        </p>
      </aside>

      <aside className="border border-gold/30 bg-gold/5 rounded-lg p-5 mb-10">
        <h2 className="text-white font-bold text-sm mb-2">Affiliate disclosure</h2>
        <p className="text-white/70 text-sm leading-relaxed">
          This site is a participant in the Amazon Services LLC Associates Program, an affiliate
          advertising program designed to provide a means for sites to earn advertising fees by
          advertising and linking to Amazon.com. We may earn from qualifying purchases at no extra
          cost to you. Not financial advice. Not sponsored stock picks.
        </p>
      </aside>

      <div className="space-y-6">
        {books.map((item) => (
          <Pick key={item.search} {...item} heading="h2" />
        ))}
      </div>

      <h2 className="text-white font-mono text-lg tracking-wide mt-12 mb-6">On the desk</h2>
      <div className="space-y-6">
        {desk.map((item) => (
          <Pick key={item.search} {...item} heading="h3" />
        ))}
      </div>
    </div>
  )
}
