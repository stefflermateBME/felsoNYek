import React from 'react'
import FullHero from '../components/FullHero'
import SEO, { BASE_URL, SITE_NAME } from '../components/SEO'
import GalleryGrid from '../components/GalleryGrid'
import Accordion from '../components/Accordion'

const galleryImages = [
  {
    src: '/webvadfotok/20230501_074719.jpg',
    alt: 'Hajnali napfelkelte a Felsőnyék–Fűrgedi vadászterületen'
  },
  {
    src: '/webvadfotok/20230717_054135.jpg',
    alt: 'Nyári pirkadat a Tolnai-dombság szántóján'
  },
  {
    src: '/webvadfotok/20240118_093005.jpg',
    alt: 'Téli vadásznap a felsőnyéki területen'
  },
  {
    src: '/webvadfotok/FB_IMG_1755955209839.jpg',
    alt: 'Vadásztársasági összejövetel a vadászház előtt'
  },
  {
    src: '/webvadfotok/received_7438108269573257.jpeg',
    alt: 'Trófeabemutató a felsőnyéki vadászháznál'
  },
  {
    src: '/webvadfotok/1731429515528.jpeg',
    alt: 'Őszi terepszemle a Felsőnyék–Fűrgedi vadászterületen'
  }
]

const faqItems = [
  {
    title: 'Hogyan lehetek tag?',
    content: (
      <p>
        A tagsági felvétel személyes ajánlás és közgyűlési jóváhagyás alapján történik. Vedd fel velünk a kapcsolatot,
        és végigvezetünk a jelölési folyamaton, valamint tájékoztatunk az aktuális létszámról.
      </p>
    )
  },
  {
    title: 'Milyen lehetőségek vannak vendégvadászatra?',
    content: (
      <p>
        Elsősorban őzbakra és gímszarvas bikára kínálunk vezetett vendégvadászatot. A pontos időpontok, díjak és
        feltételek egyeztetéséhez keresd Koczán Csaba vadászmestert.
      </p>
    )
  },
  {
    title: 'Hol érhetők el a szabályzatok és dokumentumok?',
    content: (
      <p>
        Az alapszabály, házirend, GDPR tájékoztató és az éves beszámolók a Dokumentumok oldalon találhatók, letölthető
        PDF formátumban.
      </p>
    )
  }
]

const homeDescription =
  'Tolnai-dombsági vadászterület, gazdag nagy- és apróvad állomány, családias közösség és felelős vadgazdálkodás a Felsőnyék-Fürgedi Vadásztársaságnál.'

const homeSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${BASE_URL}/#home`,
  url: `${BASE_URL}/`,
  name: `Kezdőlap | ${SITE_NAME}`,
  description: homeDescription,
  isPartOf: {
    '@id': `${BASE_URL}#website`
  }
}

export default function Home() {
  return (
    <div className="space-y-16">
      <SEO
        title="Kezdőlap"
        description={homeDescription}
        url="/"
        keywords={[
          'Felsőnyék-Fürgedi Vadásztársaság',
          'vadásztársaság Tolna',
          'őzbak vadászat',
          'vendégvadászat Tolna megye',
          'vadászhírek'
        ]}
        schema={homeSchema}
      />
      <FullHero
        eyebrow="Tolnai-dombság • Fenntartható vadgazdálkodás"
        badge="1996 óta"
        title="Felsőnyék-Fürgedi Vadásztársaság"
        subtitle="Felelős vadgazdálkodás, hagyományőrző közösség és páratlan vadászati élmények a Sió mente és a Tolnai-dombság találkozásánál."
      />

      <section className="container">
        <div className="grid md:grid-cols-[1.2fr,0.8fr] gap-8 lg:gap-12 items-start">
          <div className="glass p-8 md:p-10 space-y-6">
            <span className="section-title">85 tag • 4500+ hektár</span>
            <h2 className="text-3xl md:text-4xl font-semibold text-white leading-snug">
              Változatos élőhely, erős vadállomány és összetartó csapat
            </h2>
            <p className="muted">
              Vadászterületünk dombvidéki erdők, mozaikos mezőgazdasági táblák és vizes élőhelyek találkozásánál húzódik.
              A vadgazdálkodási tervet saját hivatásos vadászaink irányítják, akik kiemelt figyelmet fordítanak a
              takarmányozásra, élőhely-fejlesztésre és a vadkárok megelőzésére.
            </p>
            <div className="stat-grid">
              <div className="stat-card">
                <h3>4 500+</h3>
                <p className="muted text-sm mt-1">hektár kezelt vadászterület</p>
              </div>
              <div className="stat-card">
                <h3>2 hivatásos</h3>
                <p className="muted text-sm mt-1">vadász koordinálja a mindennapokat</p>
              </div>
              <div className="stat-card">
                <h3>25 fő</h3>
                <p className="muted text-sm mt-1">aktív tagság, vendégvadász lehetőség</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="card space-y-2">
              <h3 className="text-xl font-semibold text-white">Vadászati kiemelt fajok</h3>
              <p className="muted text-sm leading-relaxed">
                Őz, gímszarvas, vaddisznó és dámvad állandó jelenléttel, apróvadak közül fácán, mezei nyúl és vízivad.
                Vendégvadászok számára kiemelt szezonokat és személyre szabott programokat szervezünk.
              </p>
            </div>
            <div className="card space-y-2">
              <h3 className="text-xl font-semibold text-white">Közösség és hagyomány</h3>
              <p className="muted text-sm leading-relaxed">
                A vadászati etika átadása, a fiatal vadászok támogatása és a közös élmények ápolása épp olyan fontos számunkra,
                mint a sikeres vadászat. A szezonnyitó és -záró társasvadászatok igazi közösségi ünnepek.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container space-y-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <span className="section-title">Galéria</span>
            <h2 className="text-3xl font-semibold text-white mt-2">Pillanatképek a terepről és közösségi eseményekről</h2>
            <p className="muted mt-2 max-w-2xl">
              Folyamatosan bővítjük vizuális archívumunkat, hogy bemutassuk a Tolnai-dombság atmoszféráját és a közösség
              meghatározó pillanatait.
            </p>
          </div>
          <a href="/gallery" className="btn-ghost text-xs uppercase tracking-[0.35em]">
            Teljes galéria
          </a>
        </div>
        <GalleryGrid images={galleryImages} />
      </section>

      <section className="container grid lg:grid-cols-2 gap-10 items-start">
        <div className="glass p-8 md:p-10 space-y-6">
          <span className="section-title">Történetünk</span>
          <h2 className="text-3xl font-semibold text-white">Értékeink, amelyek ma is irányt mutatnak</h2>
          <div className="timeline">
            <div className="timeline-item">
              <h3 className="text-lg font-semibold text-white">1996 – Alapítás</h3>
              <p className="muted text-sm mt-1">
                Helyi földtulajdonosok hozták létre a társaságot, hogy saját területükön etikus, fenntartható vadászati
                gyakorlatot alakítsanak ki.
              </p>
            </div>
            <div className="timeline-item">
              <h3 className="text-lg font-semibold text-white">2000-as évek – Élőhely-fejlesztés</h3>
              <p className="muted text-sm mt-1">
                Vadföldek, sózók és itatók rendszerének fejlesztése a nagyvad-állomány egészségéért, a ragadozók
                monitorozása és a vadkárok megelőzése.
              </p>
            </div>
            <div className="timeline-item">
              <h3 className="text-lg font-semibold text-white">2020-tól – Digitalizáció és megújulás</h3>
              <p className="muted text-sm mt-1">
                Modern kommunikációs csatornák, online dokumentumtár és vendégvadász programok újragondolása a következő
                generáció számára.
              </p>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="glass p-8 space-y-4">
            <h3 className="text-2xl font-semibold text-white">Gyakran ismételt kérdések</h3>
            <p className="muted text-sm">
              Összegyűjtöttük a hozzánk érkező leggyakoribb kérdéseket, hogy gyorsan megtaláld a szükséges információt.
            </p>
            <Accordion items={faqItems} />
          </div>
        </div>
      </section>

      <section className="container">
        <div className="glass p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="badge">Kapcsolat és vendégvadászat</span>
            <h2 className="text-3xl font-semibold text-white">
              Lépj kapcsolatba velünk vendégvadászat vagy tagsági információ miatt
            </h2>
            <p className="muted">
              Egyeztessünk személyesen a tervezett időpontról, vadfajról és a szükséges engedélyekről. Személyre szabott
              ajánlatot adunk, hivatásos kísérettel.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-3">
            <a href="tel:+36303375313" className="btn-ghost text-sm font-semibold">
              Hívás: +36 30 337 5313
            </a>
            <a href="/contact" className="btn">
              Kapcsolatfelvétel
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
