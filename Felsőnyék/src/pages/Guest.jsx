import React from 'react'
import FullHero from '../components/FullHero'
import SEO, { BASE_URL, SITE_NAME } from '../components/SEO'

const description =
  'Információk vendégvadászoknak: feltételek, árak és jelentkezés a Felsőnyék-Fürgedi Vadásztársaságnál.'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${BASE_URL}/guest#guest`,
  url: `${BASE_URL}/guest`,
  name: `Vendégvadászat | ${SITE_NAME}`,
  description,
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Milyen vadfajokra lehet vendégvadászatot igényelni?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Elsősorban őzbakra és gímszarvas bikára szervezünk vendégvadászatot, de a szezonális lehetőségek függvényében vaddisznó és apróvad programokat is biztosítunk.'
      }
    },
    {
      '@type': 'Question',
      name: 'Hogyan lehet vendégvadászatra jelentkezni?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Telefonon vagy e-mailben lehet egyeztetni a vadászmesterrel, aki tájékoztat a szabad időpontokról, díjszabásról és a szükséges engedélyekről.'
      }
    }
  ]
}

export default function Guest() {
  return (
    <div className="space-y-16">
      <SEO
        title="Vendégvadászat"
        description={description}
        url="/guest"
        keywords={['vendégvadászat', 'őzbak vendégvadászat', 'vadászat Tolna megye']}
        schema={schema}
      />
      <FullHero
        eyebrow="Vendégvadász programok"
        badge="Személyre szabott élmény"
        title="Vezetett vadászatok a Tolnai-dombság vadban gazdag területein"
        subtitle="A Felsőnyék-Fürgedi Vadásztársaság vendégvadászatain a terepismeret, a felelősség és a vad tisztelete egyszerre jelenik meg. Tapasztalt kísérettel biztosítjuk, hogy a vadászat élménye maradandó legyen."
      />

      <section className="container grid lg:grid-cols-[0.55fr,0.45fr] gap-8 items-start">
        <div className="glass p-8 md:p-12 space-y-6">
          <span className="section-title">Program felépítése</span>
          <h1 className="text-3xl font-semibold text-white">Mit nyújtunk vendégvadászainknak?</h1>
          <p className="muted">
            Vendégeinket a program elejétől a végéig kísérjük: előzetes egyeztetés, terepbejárás, lövés utáni teendők és
            trófeabírálat. A vadfaj, az idény és az időtartam függvényében személyre szabott ajánlatot adunk.
          </p>
          <div className="grid-auto-fit">
            <div className="card">
              <h3 className="text-lg font-semibold text-white">Őzbak</h3>
              <p className="muted text-sm mt-2">Április 15. – szeptember 30. Szigorú korosztály szerinti szelekció.</p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold text-white">Gímszarvas bika</h3>
              <p className="muted text-sm mt-2">Szeptember 1. – október 31. Egyéni csöndes vadászat vagy kísért program.</p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold text-white">Vaddisznó & apróvad</h3>
              <p className="muted text-sm mt-2">Egész évben, terelő vadászatok és időszakos apróvad hajtások.</p>
            </div>
          </div>
        </div>
        <div className="glass p-8 md:p-10 space-y-4">
          <span className="section-title">Jelentkezés lépései</span>
          <ol className="muted list-decimal list-inside space-y-2 text-sm leading-relaxed">
            <li>Kapcsolatfelvétel Koczán Csaba vadászmesterrel telefonon vagy e-mailben.</li>
            <li>Időpont és vadfaj egyeztetése, szükség esetén várólista megbeszélése.</li>
            <li>A szükséges dokumentumok (vadászjegy, felelősségbiztosítás) egyeztetése és bemutatása.</li>
            <li>Kíséret, díjszabás és esetleges előleg véglegesítése.</li>
          </ol>
          <a href="/contact" className="btn text-sm">
            Vendégvadászat egyeztetése
          </a>
        </div>
      </section>

      <section className="container">
        <div className="glass p-8 md:p-10 space-y-5">
          <h2 className="text-2xl font-semibold text-white">Kapcsolat</h2>
          <p className="muted text-sm">
            A gyors egyeztetés érdekében keresd hivatásos vadászainkat közvetlenül:
          </p>
          <ul className="muted space-y-2 text-sm">
            <li>
              <strong className="text-white">Koczán Csaba</strong>, vadászmester ·{' '}
              <a href="tel:+36305516013">+36 30 551 6013</a>
            </li>
            <li>
              <strong className="text-white">Soltész Gábor</strong>, elnök ·{' '}
              <a href="tel:+36303375313">+36 30 337 5313</a>
            </li>
            <li>
              E-mail: <a href="mailto:solteszgabor79@gmail.com">solteszgabor79@gmail.com</a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}
