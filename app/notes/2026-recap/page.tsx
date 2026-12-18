import Link from 'next/link'
import JourneyBanner from '@/components/JourneyBanner'
import JsonLd from '@/components/JsonLd'
import Placeholder from '@/components/Placeholder'
import { noteSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

const path = '/notes/2026-recap' as const

export const metadata = pageMetadata({
  title: '2026 year-end recap',
  description:
    'Year-end note for the $100K paper experiment. The December 31 scorecard is blank until the ledger is filled in. Not financial advice.',
  path,
})

export default function YearEndRecapPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <JsonLd
        data={noteSchema({
          title: '2026 year-end recap',
          description:
            'Year-end note for the $100K paper experiment. The December 31 scorecard is blank until the ledger is filled in.',
          path,
          datePublished: '2026-12-14',
        })}
      />

      <p className="text-gold font-mono text-xs tracking-widest uppercase mb-4">Notebook</p>
      <h1 className="text-4xl font-bold text-white mb-3">2026 year-end recap</h1>
      <p className="text-white/40 text-sm font-mono mb-8">John · December 14, 2026</p>

      <JourneyBanner />

      <div className="space-y-6 text-white/60 leading-relaxed mb-12">
        <p>
          Written December 14, 2026. The year is still open on this page.
          December 31 figures stay blank until I copy them from my ledger.
          Balances, returns, and stories wait for that ledger.
        </p>
        <p>
          The episode archive and the portfolio page are the public record.
          This note is the slot for the year-end scorecard.
        </p>
      </div>

      <section className="mb-12">
        <h2 className="text-white font-bold text-lg mb-4">What is already on the site</h2>
        <div className="space-y-4 text-white/60 text-sm leading-relaxed">
          <p>
            The experiment started June 7, 2026. The homepage still lists the
            starting capital as $100,000. That figure is the start of the
            experiment. It is not a December balance.
          </p>
          <p>
            The archive has 20 episodes. Episode 1 is dated June 7, 2026.
            Episode 20 is dated November 4, 2026. As of this note, the archive
            has no episode after November 4.
          </p>
          <p>
            Closed positions that were written up stay on the{' '}
            <Link href="/portfolio" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-white">
              portfolio page
            </Link>
            . The weekly videos stay on the{' '}
            <Link href="/episodes" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-white">
              episodes page
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-white font-bold text-lg mb-3">December 31 scorecard</h2>
        <p className="text-white/60 text-sm leading-relaxed mb-6">
          Each gold box is a blank. I will fill it from the ledger after the
          year closes. Until then, these lines are not results.
        </p>

        <h3 className="text-white font-bold text-sm mb-1">Portfolio value on December 31, 2026</h3>
        <Placeholder>[JOHN: add Dec 31 balance]</Placeholder>

        <h3 className="text-white font-bold text-sm mt-6 mb-1">Capital paid in through December 31, 2026</h3>
        <Placeholder>[JOHN: add capital paid in through Dec 31]</Placeholder>

        <h3 className="text-white font-bold text-sm mt-6 mb-1">Gain or loss versus that capital</h3>
        <Placeholder>[JOHN: add Dec 31 gain or loss versus capital paid in]</Placeholder>

        <h3 className="text-white font-bold text-sm mt-6 mb-1">Cash on December 31</h3>
        <Placeholder>[JOHN: add Dec 31 cash]</Placeholder>

        <h3 className="text-white font-bold text-sm mt-6 mb-1">Open positions on December 31</h3>
        <Placeholder>[JOHN: add Dec 31 open positions]</Placeholder>

        <h3 className="text-white font-bold text-sm mt-6 mb-1">Index comparison, if I am still running one</h3>
        <Placeholder>[JOHN: add Dec 31 gap versus VOO, or delete this line]</Placeholder>
      </section>

      <section className="mb-12">
        <h2 className="text-white font-bold text-lg mb-3">What I still owe in my own words</h2>
        <p className="text-white/60 text-sm leading-relaxed">
          The scorecard is numbers. These lines are the part only I can write.
          They stay blank until I write them.
        </p>
        <Placeholder>[JOHN: add what the year was actually like, in your own words]</Placeholder>
        <Placeholder>[JOHN: name one rule that held]</Placeholder>
        <Placeholder>[JOHN: name one rule that did not hold, or delete this line]</Placeholder>
      </section>

      <section className="mb-4">
        <h2 className="text-white font-bold text-lg mb-4">Until those lines are filled</h2>
        <ul className="space-y-3 text-white/60 text-sm leading-relaxed">
          <li>
            <Link href="/episodes" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-white">
              Episodes
            </Link>
            {' '}hold the weekly record through November 4.
          </li>
          <li>
            <Link href="/portfolio" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-white">
              Portfolio
            </Link>
            {' '}is the live tracker between episodes.
          </li>
          <li>
            <Link href="/notes/2027-plan" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-white">
              2027 plan
            </Link>
            {' '}is the next note. It has no return target.
          </li>
          <li>
            <Link href="/books" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-white">
              Books
            </Link>
            {' '}is the desk list, reviewed the same day as this note.
          </li>
        </ul>
      </section>
    </div>
  )
}
