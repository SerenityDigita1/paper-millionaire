import Link from 'next/link'
import Affiliate from '@/components/Affiliate'
import JourneyBanner from '@/components/JourneyBanner'
import JsonLd from '@/components/JsonLd'
import Placeholder from '@/components/Placeholder'
import { noteSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

const path = '/notes/2027-plan' as const

export const metadata = pageMetadata({
  title: '2027 plan',
  description:
    'A 2027 process plan for the paper experiment. No return target. This is my journey, not advice.',
  path,
})

export default function Plan2027Page() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <JsonLd
        data={noteSchema({
          title: '2027 plan',
          description:
            'A 2027 process plan for the paper experiment. No return target. This is my journey, not advice.',
          path,
          datePublished: '2026-12-14',
        })}
      />

      <p className="text-gold font-mono text-xs tracking-widest uppercase mb-4">Notebook</p>
      <h1 className="text-4xl font-bold text-white mb-3">2027 plan</h1>
      <p className="text-white/40 text-sm font-mono mb-8">John · December 14, 2026</p>

      <JourneyBanner />

      <div className="space-y-6 text-white/60 leading-relaxed mb-12">
        <p>
          Written December 14, 2026, before the year turns. This is how I want
          the same paper experiment to run next year. This page has no return target.
        </p>
        <p>
          A gold box is unfinished. It becomes a commitment only after I replace
          the box with my own line.
        </p>
      </div>

      <section className="mb-12">
        <h2 className="text-white font-bold text-lg mb-4">What stays in place</h2>
        <ul className="space-y-3 text-white/60 text-sm leading-relaxed list-disc pl-5">
          <li>The account stays a paper portfolio.</li>
          <li>Moves stay written down in public, on the episodes page and on this site.</li>
          <li>Sponsored stock picks stay off the site.</li>
          <li>
            The{' '}
            <Link href="/disclaimer" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-white">
              disclaimer
            </Link>
            {' '}still applies.
          </li>
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-white font-bold text-lg mb-3">Blanks to fill before this is a plan</h2>
        <p className="text-white/60 text-sm leading-relaxed mb-6">
          The 2026 episodes already contain rules I said out loud. Each line
          below is mine to confirm, change, or remove.
        </p>

        <h3 className="text-white font-bold text-sm mb-1">Episode cadence</h3>
        <Placeholder>[JOHN: add the 2027 episode cadence]</Placeholder>

        <h3 className="text-white font-bold text-sm mt-6 mb-1">Cash added, if any</h3>
        <Placeholder>[JOHN: add the 2027 contribution amount, or write none]</Placeholder>

        <h3 className="text-white font-bold text-sm mt-6 mb-1">Cap on one speculative name</h3>
        <Placeholder>
          [JOHN: add the max share of the account for one speculative position.
          Episode 16 recorded a 20% cap. Confirm it, change it, or delete that reference.]
        </Placeholder>

        <h3 className="text-white font-bold text-sm mt-6 mb-1">A rule before I add or sell</h3>
        <Placeholder>[JOHN: add one rule you will follow before adding or selling]</Placeholder>

        <h3 className="text-white font-bold text-sm mt-6 mb-1">A limit for the year</h3>
        <Placeholder>[JOHN: add one thing you will not do in 2027]</Placeholder>
      </section>

      <section className="mb-12">
        <h2 className="text-white font-bold text-lg mb-4">Desk</h2>
        <p className="text-white/60 text-sm leading-relaxed mb-4">
          Same three links as the{' '}
          <Link href="/books" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-white">
            books page
          </Link>
          , reviewed December 14, 2026. A new product waits until it has actually
          sat on the desk.
        </p>
        <ul className="space-y-3 text-sm leading-relaxed">
          <li>
            <Affiliate search="The Psychology of Money Morgan Housel">The Psychology of Money</Affiliate>
          </li>
          <li>
            <Affiliate search="The Intelligent Investor Benjamin Graham">The Intelligent Investor</Affiliate>
          </li>
          <li>
            <Affiliate search="trading journal notebook">A trading journal notebook</Affiliate>
          </li>
        </ul>
        <p className="text-white/70 text-xs leading-relaxed mt-4">
          Amazon Associates, we earn on qualifying purchases at no extra cost.
        </p>
        <Placeholder>[JOHN: add a 2027 desk habit you already keep, or delete this line]</Placeholder>
      </section>

      <section>
        <h2 className="text-white font-bold text-lg mb-3">When I will look at this again</h2>
        <Placeholder>[JOHN: add when you will revisit this plan in public]</Placeholder>
        <p className="text-white/50 text-sm leading-relaxed mt-6">
          The{' '}
          <Link href="/notes/2026-recap" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-white">
            2026 recap
          </Link>
          {' '}is the other note. Its scorecard is waiting on December 31.
        </p>
      </section>
    </div>
  )
}
