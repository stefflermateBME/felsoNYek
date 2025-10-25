import React, { useState } from 'react'
import FullHero from '../components/FullHero'
import SEO, { BASE_URL, SITE_NAME } from '../components/SEO'

const description =
  'Kapcsolatfelvétel a Felsőnyék-Fürgedi Vadásztársasággal: elérhetőségek, tisztségviselők és üzenetküldés.'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  '@id': `${BASE_URL}/contact#contact`,
  url: `${BASE_URL}/contact`,
  name: `Kapcsolat | ${SITE_NAME}`,
  description,
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+36 30 337 5313',
      contactType: 'elnök',
      name: 'Soltész Gábor'
    },
    {
      '@type': 'ContactPoint',
      telephone: '+36 30 551 6013',
      contactType: 'vadászmester',
      name: 'Koczán Csaba'
    }
  ]
}

const initialState = {
  recipient: 'info@felsonyek.hu',
  fromName: '',
  fromEmail: '',
  subject: '',
  message: ''
}

export default function Contact() {
  const [form, setForm] = useState(initialState)
  const [status, setStatus] = useState(null)

  const setField = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleReset = () => {
    setForm(initialState)
    setStatus(null)
  }

  const handleSend = (event) => {
    event.preventDefault()
    setStatus(null)

    if (!form.fromEmail || !/^[^@]+@[^@]+\.[^@]+$/.test(form.fromEmail)) {
      setStatus({ type: 'error', text: 'Kérjük, adj meg egy érvényes e-mail címet.' })
      return
    }

    if (!form.message.trim()) {
      setStatus({ type: 'error', text: 'Az üzenet mező kitöltése kötelező.' })
      return
    }

    const bodyLines = [
      form.fromName ? `Név: ${form.fromName}` : null,
      `E-mail: ${form.fromEmail}`,
      form.subject ? `Tárgy: ${form.subject}` : null,
      '',
      form.message.trim()
    ].filter(Boolean)

    const mailto = `mailto:${encodeURIComponent(form.recipient)}?subject=${encodeURIComponent(
      form.subject || 'Üzenet a weboldalon keresztül'
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`

    window.location.href = mailto
    setStatus({
      type: 'info',
      text: 'Megnyílt az alapértelmezett levelezőprogram. Kérjük, ott erősítsd meg és küldd el az üzenetet.'
    })
  }

  return (
    <div className="space-y-16">
      <SEO
        title="Kapcsolat"
        description={description}
        url="/contact"
        keywords={['vadásztársaság kapcsolat', 'Felsőnyék Fürged elérhetőség']}
        schema={schema}
      />
      <FullHero
        eyebrow="Elérhetőségeink"
        badge="Kapcsolattartás"
        title="Lépj velünk kapcsolatba"
        subtitle="Egyeztess a tagsági lehetőségekről, vendégvadászatról vagy küldj üzenetet online űrlapunkon keresztül."
      />

      <section className="container grid lg:grid-cols-2 gap-10 items-start">
        <div className="glass p-8 md:p-12 space-y-6">
          <span className="section-title">Vezetőség</span>
          <h1 className="text-3xl md:text-4xl font-semibold text-white">Kapcsolat a tisztségviselőkkel</h1>
          <p className="muted">
            Fordulj hozzánk bizalommal, ha tagsági, vendégvadászati vagy együttműködési kérdésed van. Gyors válaszra
            számíthatsz telefonon és e-mailben egyaránt.
          </p>
          <ul className="muted space-y-3 text-sm leading-relaxed">
            <li>
              <strong className="text-white">Soltész Gábor</strong>, elnök ·{' '}
              <a href="tel:+36303375313">+36 30 337 5313</a> ·{' '}
              <a href="mailto:solteszgabor79@gmail.com">solteszgabor79@gmail.com</a>
            </li>
            <li>
              <strong className="text-white">Koczán Csaba</strong>, vadászmester ·{' '}
              <a href="tel:+36305516013">+36 30 551 6013</a>
            </li>
          </ul>
          <div className="divider" />
          <span className="section-title">Székhely</span>
          <p className="muted text-sm">
            7099 Felsőnyék, Kossuth Lajos utca 33.<br />
            Adószám: 18855472-1-17 · Nyilvántartási szám: 17-02-0000862
          </p>
        </div>

        <aside className="contact-panel">
          <h2 className="text-2xl font-semibold text-white">Üzenet küldése</h2>
          <p className="muted mt-2 text-sm">
            Töltsd ki az alábbi mezőket. A Küldés gombra kattintva megnyílik az alapértelmezett levelezőprogram a megadott
            adatokkal.
          </p>
          <form onSubmit={handleSend} className="mt-6 space-y-4">
            <input
              className="input"
              placeholder="Név"
              value={form.fromName}
              onChange={setField('fromName')}
              aria-label="Név"
            />
            <input
              className="input"
              placeholder="E-mail *"
              value={form.fromEmail}
              onChange={setField('fromEmail')}
              aria-label="E-mail cím"
              required
            />
            <input
              className="input"
              placeholder="Tárgy"
              value={form.subject}
              onChange={setField('subject')}
              aria-label="Üzenet tárgya"
            />
            <textarea
              className="input"
              rows={8}
              placeholder="Üzenet *"
              value={form.message}
              onChange={setField('message')}
              aria-label="Üzenet szövege"
              required
            />
            <div className="flex flex-wrap items-center gap-3">
              <button type="submit" className="btn">
                Küldés
              </button>
              <button type="button" className="btn-ghost" onClick={handleReset}>
                Törlés
              </button>
            </div>
            {status && (
              <div
                className={`mt-2 rounded border px-3 py-2 text-sm ${
                  status.type === 'error'
                    ? 'border-red-400 bg-red-900/30 text-red-100'
                    : 'border-[#ffe2a3]/40 bg-[#ffe2a3]/10 text-[#ffe2a3]'
                }`}
              >
                {status.text}
              </div>
            )}
          </form>
        </aside>
      </section>
    </div>
  )
}
