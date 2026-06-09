// TODO: Fyll ut med din egen info!

const skills = [
  'Lodding',
  'Elektronisk feilsøking',
  'Spillkonsoll-reparasjon',
  'PC-bygging og oppgradering',
  // Legg til flere her
]

export default function OmMegPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-32 pb-24">
      {/* Header */}
      <div className="mb-16">
        <p className="font-mono text-xs uppercase tracking-widest text-brand-accent mb-2">Om meg</p>
        <h1 className="text-3xl font-semibold text-brand-text mb-4">Hvem er jeg?</h1>
      </div>

      {/* Profile section */}
      
       <div className="flex flex-col sm:flex-row gap-10 mb-16">
        {/*<div className="flex-shrink-0">
          <div className="w-32 h-32 rounded-full border-2 border-brand-accent/30 bg-brand-surface flex items-center justify-center">
            <span className="font-mono text-brand-muted text-xs text-center px-2">Legg til<br/>bilde</span>
          </div>
        </div> */}
        {/* Bio */}
        <div className="space-y-4">
          <h2 className="font-mono text-xl font-semibold text-brand-text">
            {/* TODO: Ditt navn */}
            Robin Alexander Rosland Tangen
          </h2>
          <p className="text-brand-muted leading-relaxed">
            {/* TODO: Skriv litt om deg selv – bakgrunn, erfaring, hva du brenner for */}
            Jeg er tech-entusiast, både ny og gammel teknologi. Retrospill og konsoler har en 
            spesiell plass i hjertet mitt og jeg ønsker at slike konsoler skal bringes videre til
            neste generasjon
          </p>
          <p className="text-brand-muted leading-relaxed">
            {/* TODO: Legg til mer tekst om deg */}
            Jeg har en bachelor i IT og informasjonssystemer fra USN Ringerike,
            mens jeg holdt på med dette fikk jeg også mer interessen for gammel hardware, og jeg 
            syntes det er synd at helt brukbare konsoler og pcer blir kastet fordi ingen tar seg
            tid til å få dem fikset
          </p>
        </div>
      </div>
      

      {/* Skills */}
      <div className="mb-16">
        <p className="font-mono text-xs uppercase tracking-widest text-brand-accent mb-6">Kompetanse</p>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded border border-brand-border bg-brand-surface px-3 py-1.5 font-mono text-sm text-brand-text"
            >
              {skill}
            </span>
          ))}
          {/* TODO: Legg til egne ferdigheter i skills-arrayet øverst i filen */}
        </div>
      </div>

      {/* Stats – fyll ut med dine egne tall */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
        {[
          { value: '10',    label: 'Fikset enheter' },
          { value: '3',    label: 'Fornøyde kunder' },
          { value: '60d',  label: 'Garanti' },
          { value: '100%', label: 'No fix, no fee' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-lg border border-brand-border bg-brand-surface p-4 text-center">
            <p className="font-mono text-2xl font-semibold text-brand-accent">{stat.value}</p>
            <p className="text-xs text-brand-muted mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
