import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  const { name, email, phone, device, description } = await req.json()

  try {
    await resend.emails.send({
      from: 'RobotikkTech <noreply@kontakt.robotikktech.no>',
      to: process.env.TO_EMAIL!,
      subject: `Ny forespørsel fra ${name} – ${device}`,
      html: `
        <h2>Ny henvendelse via nettsiden</h2>
        <p><strong>Navn:</strong> ${name}</p>
        <p><strong>E-post:</strong> ${email}</p>
        <p><strong>Telefon:</strong> ${phone || '–'}</p>
        <p><strong>Enhet:</strong> ${device}</p>
        <hr />
        <p><strong>Beskrivelse:</strong></p>
        <p>${description}</p>
      `,
    })
    return NextResponse.json({ ok: true })
  } catch (error) {
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
