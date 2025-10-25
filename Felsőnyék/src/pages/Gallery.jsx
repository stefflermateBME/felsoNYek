import React from 'react'
import FullHero from '../components/FullHero'
import GalleryGrid from '../components/GalleryGrid'
import SEO, { BASE_URL, SITE_NAME } from '../components/SEO'

const description =
  'Fotógaléria a Felsőnyék-Fürgedi Vadásztársaság életéről: terepek, közösségi események és vadászati pillanatok.'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${BASE_URL}/gallery#gallery`,
  url: `${BASE_URL}/gallery`,
  name: `Galéria | ${SITE_NAME}`,
  description
}

const galleryImages = [
  { src: '/webvadfotok/20230501_074719.jpg', alt: 'Hajnali napfelkelte a Felsőnyék–Fűrgedi vadászterületen' },
  { src: '/webvadfotok/20230717_054135.jpg', alt: 'Nyári pirkadat a Tolnai-dombság szántóján' },
  { src: '/webvadfotok/20240118_093005.jpg', alt: 'Téli vadásznap a felsőnyéki területen' },
  { src: '/webvadfotok/FB_IMG_1755955209839.jpg', alt: 'Vadásztársasági összejövetel a vadászház előtt' },
  { src: '/webvadfotok/received_7438108269573257.jpeg', alt: 'Trófeabemutató a felsőnyéki vadászháznál' },
  { src: '/webvadfotok/1731429515528.jpeg', alt: 'Őszi terepszemle a Felsőnyék–Fűrgedi vadászterületen' }
]

export default function Gallery() {
  return (
    <div className="space-y-16">
      <SEO
        title="Galéria"
        description={description}
        url="/gallery"
        keywords={['vadász fotók', 'vadásztársaság galéria']}
        schema={schema}
      />
      <FullHero
        eyebrow="Galéria"
        badge="Pillanatok a terepről"
        title="Vadászati élmények és közösségi emlékek"
        subtitle="Válogatás a Tolnai-dombság mindennapjaiból: hajnalban induló őzbak vadászatok, közösségi rendezvények és tájképek."
      />

      <section className="container space-y-6">
        <p className="muted max-w-3xl">
          A galériát folyamatosan bővítjük a társaság életének meghatározó pillanataival. Ha vendégként vagy tagként
          szeretnél képet megosztani, jelezd elérhetőségeinken, és felvesszük a gyűjteménybe.
        </p>
        <GalleryGrid images={galleryImages} />
      </section>
    </div>
  )
}
