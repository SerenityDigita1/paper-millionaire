import Link from 'next/link'
import EmailCapture from '@/components/EmailCapture'
import JsonLd from '@/components/JsonLd'
import { NOTES, notePath } from '@/lib/notes'
import { notesIndexSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Notes',
  description:
    'Written notes from the $100K paper experiment. The 2026 scorecard is blank until December 31. Not financial advice.',
  path: '/notes',
})

export default function NotesPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <JsonLd data={notesIndexSchema()} />
      <p className="text-gold font-mono text-xs tracking-widest uppercase mb-4">Notebook</p>
      <h1 className="text-4xl font-bold text-white mb-4">Notes</h1>
      <p className="text-white/50 text-sm leading-relaxed mb-10">
        Written updates beside the weekly videos. Episodes stay on the archive.
        Live numbers stay on the portfolio page. A gold box on a note is a blank
        I still have to fill.
      </p>

      <div className="space-y-6">
        {NOTES.map((note) => (
          <article key={note.slug} className="bg-card border border-white/10 rounded-lg p-6">
            <p className="text-white/30 font-mono text-xs mb-2">{note.date}</p>
            <h2 className="text-white text-xl font-bold mb-2">
              <Link href={notePath(note.slug)} className="hover:text-gold transition-colors">
                {note.title}
              </Link>
            </h2>
            <p className="text-white/50 text-sm leading-relaxed mb-4">{note.summary}</p>
            <Link href={notePath(note.slug)} className="text-gold font-mono text-xs hover:underline">
              Read the note →
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-16 bg-card border border-gold/20 rounded-xl p-8 text-center">
        <p className="text-white font-bold mb-2">The weekly episode is still the main record.</p>
        <p className="text-white/40 text-sm mb-6">Get it in your inbox so you do not miss a move.</p>
        <EmailCapture compact />
      </div>
    </div>
  )
}
