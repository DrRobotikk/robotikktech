import Link from 'next/link'

const services = [
  {
    icon: '🎮',
    title: 'Spillkonsoller',
    desc: 'PS1–PS5, Xbox, Nintendo og retro-konsoller. HDMI-porter, kapasitorer, laserbytte og mer.',
  },
  {
    icon: '💻',
    title: 'PC og bærbar',
    desc: 'Skjermbytte, virusrengjøring, oppgradering av RAM/SSD, tastatur og ladeporter.',
  },
  {
    icon: '📺',
    title: 'Hjemmeelektronikk',
    desc: 'TV, lydanlegg, receivere og annet hjemmeelektronikk. Feilsøking og reparasjon.',
  },
]

const promises = [
  { label: 'No fix, no fee', desc: 'Klarer jeg ikke å fikse det, betaler du kun diagnoseavgiften.' },
  { label: '60 dagers garanti', desc: 'Fullt garantert arbeid i 60 dager etter reparasjon.' },
  { label: 'Alltid prisestimat', desc: 'Du godkjenner pris og tidsestimat før arbeid starter.' },
  { label: 'Åpen kommunikasjon', desc: 'Jeg holder deg oppdatert gjennom hele prosessen.' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20 text-center">
        {/* Subtle grid bg */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#00C2FF 1px, transparent 1px), linear-gradient(90deg, #00C2FF 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Glow */}
        <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-brand-accent opacity-5 blur-3xl" />

        <p className="font-mono text-xs uppercase tracking-widest text-brand-accent mb-4">
          Elektronikkreparasjon · Hønefoss
        </p>
        <h1 className="font-mono text-4xl sm:text-6xl font-semibold tracking-tight text-brand-text max-w-3xl leading-tight">
          Vi gir elektronikken
          <br />
          <span className="text-brand-accent">nytt liv.</span>
        </h1>
        <p className="mt-6 max-w-xl text-brand-muted text-lg leading-relaxed">
          Profesjonell reparasjon av spillkonsoller, PC-er og hjemmeelektronikk.
          Ingen reparasjon — ingen regning.
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Link
            href="/priser"
            className="rounded bg-brand-accent px-6 py-3 font-mono text-sm font-semibold text-brand-bg transition-opacity hover:opacity-90"
          >
            Se priser
          </Link>
          <Link
            href="/kontakt"
            className="rounded border border-brand-border px-6 py-3 font-mono text-sm text-brand-text transition-colors hover:border-brand-accent hover:text-brand-accent"
          >
            Ta kontakt
          </Link>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-brand-muted">
          <span className="text-xs font-mono">scroll</span>
          <div className="h-8 w-px bg-gradient-to-b from-brand-muted to-transparent" />
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <p className="font-mono text-xs uppercase tracking-widest text-brand-accent mb-2">Tjenester</p>
        <h2 className="text-2xl font-semibold text-brand-text mb-12">Hva fikser jeg?</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-lg border border-brand-border bg-brand-surface p-6 transition-colors hover:border-brand-accent/30"
            >
              <span className="text-3xl mb-4 block">{s.icon}</span>
              <h3 className="font-mono text-base font-semibold text-brand-text mb-2">{s.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-brand-border bg-brand-surface">
        <div className="mx-auto max-w-5xl px-6 py-24">
          <p className="font-mono text-xs uppercase tracking-widest text-brand-accent mb-2">Slik fungerer det</p>
          <h2 className="text-2xl font-semibold text-brand-text mb-12">Fra innlevering til ferdig</h2>
          <div className="grid gap-8 sm:grid-cols-4">
            {[
              { step: '01', title: 'Send inn', desc: 'Kontakt meg og lever inn enheten din.' },
              { step: '02', title: 'Diagnose', desc: '150 kr – feilsøking opptil 1 time.' },
              { step: '03', title: 'Godkjenn', desc: 'Du får prisestimat og sier ja eller nei.' },
              { step: '04', title: 'Hent', desc: 'Betaling ved henting. Fikser vi ikke – betaler du ikke.' },
            ].map((item) => (
              <div key={item.step} className="flex flex-col gap-2">
                <span className="font-mono text-3xl font-semibold text-brand-accent opacity-40">{item.step}</span>
                <h3 className="font-mono text-sm font-semibold text-brand-text">{item.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promises */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <p className="font-mono text-xs uppercase tracking-widest text-brand-accent mb-2">Løfter</p>
        <h2 className="text-2xl font-semibold text-brand-text mb-12">Hva du alltid kan forvente</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {promises.map((p) => (
            <div key={p.label} className="flex items-start gap-4 rounded-lg border border-brand-border bg-brand-surface p-5">
              <span className="mt-0.5 text-brand-accent font-mono text-lg">✓</span>
              <div>
                <p className="font-mono text-sm font-semibold text-brand-text">{p.label}</p>
                <p className="text-sm text-brand-muted mt-1">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <div className="rounded-xl border border-brand-accent/20 bg-brand-surface p-10 text-center">
          <h2 className="font-mono text-2xl font-semibold text-brand-text mb-3">Klar til å sende inn?</h2>
          <p className="text-brand-muted mb-8">Ta kontakt så finner vi en løsning.</p>
          <Link
            href="/kontakt"
            className="inline-block rounded bg-brand-accent px-8 py-3 font-mono text-sm font-semibold text-brand-bg transition-opacity hover:opacity-90"
          >
            Kontakt meg
          </Link>
        </div>
      </section>
    </>
  )
}
