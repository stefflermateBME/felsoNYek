import React from 'react'
import FullHero from '../components/FullHero'
import SEO, { BASE_URL, SITE_NAME } from '../components/SEO'

const description =
  'Tagsági információk, szabályzatok és letölthető dokumentumok a Felsőnyék-Fürgedi Vadásztársaságról.'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${BASE_URL}/membership#membership`,
  url: `${BASE_URL}/membership`,
  name: `Tagság | ${SITE_NAME}`,
  description
}

const documents = [
  {
    title: 'Alapszabály',
    url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/Alapszab%C3%A1ly%20m%C3%B3d%2020230521%20j%C3%B3v%C3%A1hagyott.pdf',
    year: 2023
  },
  {
    title: 'Házirend',
    url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/szab%C3%A1lyzatok%20hat%C3%A1r/H%C3%A1zi%20szab%C3%A1lyzat%20M%C3%93D%20%202018-6-23.pdf',
    year: 2018
  },
  {
    title: 'Fegyelmi szabályzat',
    url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/szab%C3%A1lyzatok%20hat%C3%A1r/Fegyelmi%20szab%C3%A1lyzat%202017-2-25.pdf',
    year: 2017
  },
  {
    title: 'Adatvédelmi szabályzat',
    url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/szab%C3%A1lyzatok%20hat%C3%A1r/F-F%20VE%20adatv%C3%A9delmi%20szab%C3%A1lyzat%20.pdf',
    year: 2020
  },
  {
    title: 'Vadászterületi határozat',
    url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/szab%C3%A1lyzatok%20hat%C3%A1r/39-257-3-2018%20al%C3%A1%C3%ADrt.pdf',
    year: 2018
  },
  {
    title: 'Terület térképe',
    url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/szab%C3%A1lyzatok%20hat%C3%A1r/A4454250-403%20t%C3%A9rk%C3%A9p%20b%C3%A9rleti%20szerz%C5%91d%C3%A9shez.pdf',
    year: 2018
  }
]

export default function Membership() {
  return (
    <div className="space-y-16">
      <SEO
        title="Tagság"
        description={description}
        url="/membership"
        keywords={['vadásztársaság tagság', 'vadász alapszabály', 'Felsőnyék Fürged szabályzat']}
        schema={schema}
      />
      <FullHero
        eyebrow="Tagság és csatlakozás"
        badge="Dokumentumtár"
        title="Szabályzatok, jogosultságok és belépési tudnivalók"
        subtitle="Átlátható működés és jól szervezett tagság: ismerd meg a belépés feltételeit, a közösségi munka részleteit és a letölthető szabályzatokat."
      />

      <section className="container space-y-10">
        <div className="glass p-8 md:p-12 grid lg:grid-cols-[0.4fr,0.6fr] gap-8">
          <div className="relative">
            <img
              src="/webvadfotok/FB_IMG_1755955209839.jpg"
              alt="Vadásztársasági összejövetel a vadászház előtt"
              className="w-full h-56 object-cover rounded-[18px] border border-white/10"
              loading="lazy"
            />
          </div>
          <div className="space-y-4">
            <span className="section-title">Tagsági feltételek</span>
            <h1 className="text-3xl font-semibold text-white">Közösség, amelyben a felelősség megoszlik</h1>
            <p className="muted">
              A tagság személyes meghívás alapján bővül. Az új tagok felvételéről a közgyűlés dönt a házirendben rögzített
              feltételek mentén. A jelölteknek vállalniuk kell a közösségi munkát, az éves hozzájárulások megfizetését és a
              vadgazdálkodási tervben meghatározott feladatok aktív támogatását.
            </p>
            <p className="muted">
              A tagság az éves közgyűléseken kap részletes tájékoztatást az eredményekről, pénzügyekről és a következő
              időszak terveiről. A transzparens működés érdekében a szabályzatok és beszámolók nyilvánosan elérhetők.
            </p>
          </div>
        </div>

        <div className="glass p-8 md:p-10">
          <h2 className="text-2xl font-semibold text-white">Letölthető szabályzatok</h2>
          <p className="muted text-sm mt-2">
            Az alábbi dokumentumok PDF formátumban nyílnak meg. Minden szabályzat naprakész és a társaság működésének
            alapját képezi.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-100/85">
              <thead>
                <tr className="text-slate-200/60 uppercase tracking-[0.2em] text-xs">
                  <th className="pb-3 pr-4">Dokumentum</th>
                  <th className="pb-3 pr-4">Év</th>
                  <th className="pb-3">Link</th>
                </tr>
              </thead>
              <tbody>
                {documents.map((doc) => (
                  <tr key={doc.title} className="border-t border-white/8">
                    <td className="py-3 pr-4 font-medium text-white">{doc.title}</td>
                    <td className="py-3 pr-4">{doc.year}</td>
                    <td className="py-3">
                      <a
                        className="text-[#ffe2a3] hover:text-white transition-colors"
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Megnyitás (PDF)
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass p-8 md:p-10 space-y-5">
          <h2 className="text-2xl font-semibold text-white">Kötelezettségek és tagsági előnyök</h2>
          <div className="grid-auto-fit">
            <div className="card">
              <h3 className="text-lg font-semibold text-white">Éves hozzájárulás</h3>
              <p className="muted text-sm mt-2">
                Biztosítja a vadföldek művelését, a takarmányellátást, az élőhely-fejlesztéseket és a vadkárelhárítást.
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold text-white">Közösségi munka</h3>
              <p className="muted text-sm mt-2">
                A szórók, sózók, magaslesek és vadföldek karbantartása a közösség közös felelőssége, egységes minőségben.
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold text-white">Vadászati lehetőség</h3>
              <p className="muted text-sm mt-2">
                A vadászati rend szerint kiosztott kvóták figyelembe veszik a tagság aktivitását és az állomány védelmét.
              </p>
            </div>
          </div>
          <div className="divider" />
          <p className="muted text-sm">
            <strong className="text-white">Kapcsolat:</strong> Soltész Gábor elnök ·{' '}
            <a href="tel:+36303375313">+36 30 337 5313</a> ·{' '}
            <a href="mailto:solteszgabor79@gmail.com">solteszgabor79@gmail.com</a>
          </p>
        </div>
      </section>
    </div>
  )
}
