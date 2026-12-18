export default function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs leading-relaxed text-gold bg-gold/10 border border-gold/30 rounded px-3 py-2 my-3">
      {children}
    </p>
  )
}
