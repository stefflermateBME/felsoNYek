import React from 'react'
import FullHero from '../components/FullHero'
import SEO, { BASE_URL, SITE_NAME } from '../components/SEO'

const description =
  'Impresszum, üzemeltetői és jogi információk a Felsőnyék-Fürgedi Vadásztársaság weboldalához.'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': `${BASE_URL}/imprint#imprint`,
  url: `${BASE_URL}/imprint`,
  name: `Impresszum | ${SITE_NAME}`,
  description
}

export default function Imprint() {
  return (
    <div className="space-y-16">
      <SEO
        title="Impresszum"
        description={description}
        url="/imprint"
        keywords={['impresszum', 'jogi információk']}
        schema={schema}
      />
      <FullHero
        eyebrow="Jogi információk"
        badge="Transparency"
        title="Impresszum és adatvédelem"
        subtitle="Az oldal üzemeltetője, elérhetőségei és a közzétett dokumentumokra vonatkozó tájékoztatás."
      />

      <section className="container">
        <div className="glass p-8 md:p-10 space-y-4">
          <h1 className="text-3xl font-semibold text-white">Üzemeltető</h1>
          <p className="muted text-sm">
            <strong className="text-white">Név:</strong> Felsőnyék-Fürgedi Vadásztársaság
          </p>
          <p className="muted text-sm">
            <strong className="text-white">Székhely:</strong> 7099 Felsőnyék, Kossuth Lajos utca 33.
          </p>
          <p className="muted text-sm">
            <strong className="text-white">Adószám:</strong> 18855472-1-17
          </p>
          <p className="muted text-sm">
            <strong className="text-white">Nyilvántartási szám:</strong> 17-02-0000862
          </p>
          <p className="muted text-sm">
            <strong className="text-white">Bírósági bejegyzés:</strong> Szekszárdi Törvényszék · 1700/Pk.60162/1996
          </p>
          <div className="divider" />
          <h2 className="text-2xl font-semibold text-white">Kapcsolat</h2>
          <p className="muted text-sm">
            E-mail: <a href="mailto:solteszgabor79@gmail.com">solteszgabor79@gmail.com</a> · Telefon:{' '}
            <a href="tel:+36303375313">+36 30 337 5313</a>
          </p>
          <div className="divider" />
          <h2 className="text-2xl font-semibold text-white">Adatvédelem</h2>
          <p className="muted text-sm">
            A weboldal célja a társaság működésének bemutatása és a tagság tájékoztatása. Az adatkezelés részleteit az
            adatvédelmi szabályzat tartalmazza, amely a <a href="/documents">Dokumentumok</a> oldalon érhető el.
          </p>
        </div>
      </section>
    </div>
  )
}
