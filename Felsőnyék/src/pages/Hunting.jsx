import React from 'react'
import FullHero from '../components/FullHero'
import Reveal from '../components/Reveal'
import SEO, { BASE_URL, SITE_NAME } from '../components/SEO'

const description =
  'Vadászati lehetőségek a Felsőnyék-Fürgedi Vadásztársaságnál: őzbak, gímszarvas, vaddisznó és apróvad vendégvadászat Tolna megyében.'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${BASE_URL}/hunting#hunting`,
  url: `${BASE_URL}/hunting`,
  name: `Vadászati lehetőségek | ${SITE_NAME}`,
  description
}

const thumbnailImages = [
  { src: '/webvadfotok/20230501_074719.jpg', alt: 'Hajnali napfelkelte a Felsőnyék–Fűrgedi vadászterületen' },
  { src: '/webvadfotok/20240118_093005.jpg', alt: 'Téli vadásznap a felsőnyéki területen' },
  { src: '/webvadfotok/received_7438108269573257.jpeg', alt: 'Trófeabemutató a felsőnyéki vadászháznál' }
]

export default function Hunting() {
  return (
    <div className="space-y-16">
      <SEO
        title="Vadászati lehetőségek"
        description={description}
        url="/hunting"
        keywords={[
          'vendégvadászat Tolna megye',
          'őzbak vadászat',
          'gímszarvas vadászat',
          'vadásztársaság vadászati lehetőségek'
        ]}
        schema={schema}
      />
      <FullHero
        image="/webvadfotok/20230717_054135.jpg"
        eyebrow="Vadászati élmények • Tolna megye"
        badge="Vendégvadászat"
        title="Őz, gím, vaddisznó és apróvad vezetett vadászatai"
        subtitle="Személyre szabott vadászprogramok, tapasztalt kíséret és gondosan karbantartott vadászterület a Tolnai-dombságban."
      />

      <section className="container grid lg:grid-cols-[1.1fr,0.9fr] gap-10 items-start">
        <div className="glass p-8 md:p-12 space-y-6">
          <span className="section-title">Vendégvadászat</span>
          <h1 className="text-3xl md:text-4xl font-semibold text-white">
            Tapasztalt kíséret, gondosan felkészített terület
          </h1>
          <p className="muted">
            Vadászterületünk a Tolnai-dombság és a Sió mente találkozásánál fekszik, ahol a változatos tájkép ideális
            élőhelyet biztosít a nagyvadak számára. A vendégvadászatokat hivatásos vadászaink kísérik végig a terep
            felkészítésétől a trófea-bírálatig, így a vadászat élménye biztonságos és a vadgazdálkodási tervvel összhangban
            zajlik.
          </p>
          <div className="grid-auto-fit">
            <div className="card">
              <h3 className="text-lg font-semibold text-white">Őzbak vadászat</h3>
              <p className="muted text-sm mt-2">
                Áprilistól szeptemberig tartó idény, kiemelt figyelemmel a korosztályokra és a trófeaminőségre.
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold text-white">Gímszarvas bika</h3>
              <p className="muted text-sm mt-2">
                Szeptemberi bőgés idején szervezett egyéni és kísért vadászatok, szükség szerint szezonális kvótával.
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold text-white">Vaddisznó & apróvad</h3>
              <p className="muted text-sm mt-2">
                Éves szinten szervezett terelő vadászatok, apróvadból fácán, mezei nyúl és vízivad lehetőség.
              </p>
            </div>
          </div>
          <p className="muted text-sm">
            <strong className="text-white">Érdeklődni:</strong> Koczán Csaba vadászmester ·{' '}
            <a href="tel:+36305516013">+36 30 551 6013</a>
          </p>
        </div>
        <div className="glass p-8 md:p-10 space-y-4">
          <span className="section-title">Szolgáltatásaink</span>
          <ul className="muted space-y-3 text-sm leading-relaxed">
            <li>Előzetes egyeztetés alapján szervezett vendégvadászat, rugalmas időpontokkal.</li>
            <li>Tapasztalt, helyismerettel rendelkező hivatásos vadászok kísérete minden programon.</li>
            <li>Trófea-előkészítés és minősítés, szükség esetén preparátor partnerekkel.</li>
            <li>Vadföldek, sózók és szórók folyamatos karbantartása a vadállomány megőrzéséért.</li>
            <li>Vadászházi infrastruktúra közgyűlésekhez, eligazításokhoz és közösségi alkalmakhoz.</li>
          </ul>
          <a href="/contact" className="btn mt-4 inline-flex text-sm">
            Vendégvadászat egyeztetése
          </a>
        </div>
      </section>

      <section className="container">
        <div className="glass p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {thumbnailImages.map((image) => (
              <Reveal key={image.src}>
                <div className="overflow-hidden rounded-[18px] border border-white/8 bg-white/5 backdrop-blur transition-all duration-300 hover:-translate-y-1">
                  <img
                    loading="lazy"
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-48 object-cover"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
