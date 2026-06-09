import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-brand-border mt-24">
      <div className="mx-auto max-w-5xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-sm text-brand-muted">
          © {new Date().getFullYear()} RobotikkTech
        </span>
        <nav className="flex gap-6">
          <Link href="/priser"  className="text-sm text-brand-muted hover:text-brand-text transition-colors">Priser</Link>
          <Link href="/om-meg"  className="text-sm text-brand-muted hover:text-brand-text transition-colors">Om meg</Link>
          <Link href="/kontakt" className="text-sm text-brand-muted hover:text-brand-text transition-colors">Kontakt</Link>
        </nav>
      </div>
    </footer>
  )
}
