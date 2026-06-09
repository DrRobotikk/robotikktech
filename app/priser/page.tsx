import Link from 'next/link'

const categories = [
  {
    title: 'Spillkonsoller',
    icon: '🎮',
    items: [
      { name: 'Knapp / port-bytte', price: '300 kr' },
      { name: 'Rengjøring og støvfjerning', price: '350 kr' },
      { name: 'Laserbytte (CD/DVD)', price: '500 kr' },
      { name: 'Kapasitorbytting', price: '600 kr' },
      { name: 'HDMI-port bytte', price: '700 kr' },
      { name: 'Vifterens + termalpasta', price: '500 kr' },
    ],
  },
  {
    title: 'PC – stasjonær',
    icon: '🖥️',
    items: [
      { name: 'Virusrengjøring / reinstallering', price: '400 kr' },
      { name: 'Oppgradering (RAM / SSD)', price: '300 kr' },
      { name: 'Støvrengjøring + termalpasta', price: '350 kr' },
      { name: 'Feilsøking / generell reparasjon', price: 'Fra 500 kr' },
    ],
  },
  {
    title: 'Bærbar PC',
    icon: '💻',
    items: [
      { name: 'Skjermbytte', price: '600 kr' },
      { name: 'Tastaturbytte', price: '500 kr' },
      { name: 'Ladeport-reparasjon', price: '450 kr' },
      { name: 'Batteri', price: '400 kr' },
      { name: 'rengjøring + termalpasta', price: '350' }
    ],
  },
  {
    title: 'Hjemmeelektronikk',
    icon: '📺',
    items: [
      { name: 'TV / skjerm – enkel feil', price: '400–700 kr' },
      { name: 'Lydanlegg / receiver', price: '400–900 kr' },
      { name: 'Annet hjemmeelektronikk', price: 'Fra 300 kr' },
    ],
  },
]

const policies = [
  { title: 'No fix, no fee', desc: 'Fikser jeg ikke enheten, betaler du kun diagnoseavgiften på 150 kr.' },
  { title: '60 dagers garanti', desc: 'Fullt garantert arbeid i 60 dager etter utført reparasjon.' },
  { title: 'Deler avklares alltid', desc: 'Jeg bestiller aldri deler uten at du har godkjent det på forhånd.' },
  { title: 'Ansvarsfraskrivelse', desc: 'Forhåndseksisterende skader som avdekkes under reparasjon dekkes ikke.' },
]

export default function PriserPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-32 pb-24">
      {/* Header */}
      <div className="mb-16">
        <p className="font-mono text-xs uppercase tracking-widest text-brand-accent mb-2">Prisliste</p>
        <h1 className="text-3xl font-semibold text-brand-text mb-4">Hva koster det?</h1>
        <p className="text-brand-muted max-w-xl leading-relaxed">
          Alle priser er for arbeid eksklusiv deler. Deler faktureres separat med 30&nbsp;% påslag.
          Diagnoseavgiften på <strong className="text-brand-text">150 kr</strong> trekkes fra totalprisen
          dersom reparasjonen gjennomføres.
        </p>
      </div>

      {/* Diagnose banner */}
      <div className="mb-10 flex items-center gap-4 rounded-lg border border-brand-accent/30 bg-brand-surface px-6 py-4">
        <span className="font-mono text-2xl text-brand-accent">150 kr</span>
        <div>
          <p className="font-mono text-sm font-semibold text-brand-text">Diagnoseavgift</p>
          <p className="text-sm text-brand-muted">Inntil 1 times feilsøking. Trekkes fra totalprisen ved reparasjon.</p>
        </div>
      </div>

      {/* Price categories */}
      <div className="grid gap-6 sm:grid-cols-2">
        {categories.map((cat) => (
          <div
            key={cat.title}
            className="rounded-lg border border-brand-border bg-brand-surface p-6"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="text-2xl">{cat.icon}</span>
              <h2 className="font-mono text-base font-semibold text-brand-text">{cat.title}</h2>
            </div>
            <ul className="space-y-0">
              {cat.items.map((item, i) => (
                <li
                  key={item.name}
                  className={`flex justify-between items-baseline py-2.5 text-sm ${
                    i < cat.items.length - 1 ? 'border-b border-brand-border' : ''
                  }`}
                >
                  <span className="text-brand-muted">{item.name}</span>
                  <span className="font-mono text-brand-text ml-4 whitespace-nowrap">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Timepris */}
      <div className="mt-6 rounded-lg border border-brand-border bg-brand-surface px-6 py-4 flex justify-between items-center">
        <div>
          <p className="font-mono text-sm font-semibold text-brand-text">Timepris – komplekse jobber</p>
          <p className="text-sm text-brand-muted mt-0.5">Brukes ved ukjente feil der fast pris ikke er mulig.</p>
        </div>
        <span className="font-mono text-brand-accent whitespace-nowrap ml-6">350 kr/t</span>
      </div>

      {/* Policy */}
      <div className="mt-16">
        <p className="font-mono text-xs uppercase tracking-widest text-brand-accent mb-2">Betingelser</p>
        <h2 className="text-2xl font-semibold text-brand-text mb-8">Det fine med å bruke oss</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {policies.map((p) => (
            <div key={p.title} className="flex gap-4 rounded-lg border border-brand-border bg-brand-surface p-5">
              <span className="text-brand-accent font-mono mt-0.5">✓</span>
              <div>
                <p className="font-mono text-sm font-semibold text-brand-text">{p.title}</p>
                <p className="text-sm text-brand-muted mt-1 leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-16 text-center">
        <p className="text-brand-muted mb-6">Usikker på pris for din enhet? Ta kontakt, så gir jeg deg et estimat.</p>
        <Link
          href="/kontakt"
          className="inline-block rounded bg-brand-accent px-8 py-3 font-mono text-sm font-semibold text-brand-bg transition-opacity hover:opacity-90"
        >
          Kontakt meg
        </Link>
      </div>
    </div>
  )
}
