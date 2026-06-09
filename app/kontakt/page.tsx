'use client'
import { useState } from 'react'

type FormState = {
  name: string
  email: string
  phone: string
  device: string
  description: string
}

const deviceOptions = [
  'Spillkonsoll',
  'Stasjonær PC',
  'Bærbar PC',
  'TV / skjerm',
  'Lydanlegg',
  'Annet',
]

export default function KontaktPage() {
  const [form, setForm] = useState<FormState>({
    name: '', email: '', phone: '', device: '', description: '',
  })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

async function handleSubmit(e: React.FormEvent) {
  e.preventDefault()
  setLoading(true)

  try {
    const res = await fetch('/api/kontakt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    const data = await res.json()
    console.log('Svar fra API:', data)

    if (res.ok) setSent(true)
    else alert('Noe gikk galt: ' + JSON.stringify(data))
  } catch (err) {
    console.error('Fetch feilet:', err)
    alert('Kunne ikke nå API-et: ' + err)
  } finally {
    setLoading(false)
  }
}
  if (sent) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <span className="font-mono text-5xl text-brand-accent mb-6">✓</span>
        <h1 className="font-mono text-2xl font-semibold text-brand-text mb-3">Melding mottatt!</h1>
        <p className="text-brand-muted max-w-sm">
          Takk for henvendelsen, {form.name.split(' ')[0]}. Jeg kommer tilbake til deg så snart som mulig.
        </p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-6 pt-32 pb-24">
      {/* Header */}
      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-brand-accent mb-2">Kontakt</p>
        <h1 className="text-3xl font-semibold text-brand-text mb-4">Send inn en forespørsel</h1>
        <p className="text-brand-muted leading-relaxed">
          Beskriv problemet med enheten din, så tar jeg kontakt med et estimat innen kort tid.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name + email */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block font-mono text-xs text-brand-muted mb-1.5" htmlFor="name">
              Navn *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Ola Nordmann"
              className="w-full rounded border border-brand-border bg-brand-surface px-4 py-2.5 text-sm text-brand-text placeholder:text-brand-muted/50 focus:border-brand-accent focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block font-mono text-xs text-brand-muted mb-1.5" htmlFor="email">
              E-post *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="ola@example.com"
              className="w-full rounded border border-brand-border bg-brand-surface px-4 py-2.5 text-sm text-brand-text placeholder:text-brand-muted/50 focus:border-brand-accent focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Phone + device */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block font-mono text-xs text-brand-muted mb-1.5" htmlFor="phone">
              Telefon
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="+47 000 00 000"
              className="w-full rounded border border-brand-border bg-brand-surface px-4 py-2.5 text-sm text-brand-text placeholder:text-brand-muted/50 focus:border-brand-accent focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block font-mono text-xs text-brand-muted mb-1.5" htmlFor="device">
              Type enhet *
            </label>
            <select
              id="device"
              name="device"
              required
              value={form.device}
              onChange={handleChange}
              className="w-full rounded border border-brand-border bg-brand-surface px-4 py-2.5 text-sm text-brand-text focus:border-brand-accent focus:outline-none transition-colors appearance-none"
            >
              <option value="" disabled>Velg enhet…</option>
              {deviceOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block font-mono text-xs text-brand-muted mb-1.5" htmlFor="description">
            Beskriv problemet *
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows={5}
            value={form.description}
            onChange={handleChange}
            placeholder="F.eks. «PS4 starter ikke, det blinker blått og slår seg av etter noen sekunder.»"
            className="w-full rounded border border-brand-border bg-brand-surface px-4 py-2.5 text-sm text-brand-text placeholder:text-brand-muted/50 focus:border-brand-accent focus:outline-none transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-brand-accent py-3 font-mono text-sm font-semibold text-brand-bg transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {loading ? 'Sender…' : 'Send forespørsel'}
        </button>
      </form>

      {/* Info cards */}
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-brand-border bg-brand-surface p-5">
          <p className="font-mono text-xs text-brand-accent mb-1">Responstid</p>
          <p className="text-sm text-brand-text font-medium">Innen 24 timer</p>
          <p className="text-xs text-brand-muted mt-1">Hverdager</p>
        </div>
        <div className="rounded-lg border border-brand-border bg-brand-surface p-5">
          <p className="font-mono text-xs text-brand-accent mb-1">Sted</p>
          <p className="text-sm text-brand-text font-medium">Hønefoss</p>
          <p className="text-xs text-brand-muted mt-1">Frakt mulig for langtrekkende kunder</p>
        </div>
      </div>
    </div>
  )
}
