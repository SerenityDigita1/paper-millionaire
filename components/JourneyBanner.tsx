import Link from 'next/link'

export default function JourneyBanner() {
  return (
    <aside className="border border-gold/30 bg-gold/5 rounded-lg p-5 mb-10">
      <h2 className="text-white font-bold text-sm mb-2">This is my journey, not advice</h2>
      <p className="text-white/70 text-sm leading-relaxed">
        Paper trades only. I write down my own experiment. Read the{' '}
        <Link href="/disclaimer" className="text-gold underline decoration-gold/40 underline-offset-2 hover:text-white">
          disclaimer
        </Link>
        {' '}before you treat any line here as a cue to act.
      </p>
    </aside>
  )
}
