import React from 'react'
import FullHero from '../components/FullHero'
import SEO, { BASE_URL, SITE_NAME } from '../components/SEO'

const description =
  'Ismerd meg a Felsőnyék-Fürgedi Vadásztársaság történetét, küldetését és a Tolnai-dombságon végzett vadgazdálkodási munkát.'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': `${BASE_URL}/about#about`,
  url: `${BASE_URL}/about`,
  name: `Rólunk | ${SITE_NAME}`,
  description
}

export default function About() {
  return (
    <div className="space-y-16">
      <SEO
        title="Rólunk"
        description={description}
        url="/about"
        keywords={['vadásztársaság története', 'Felsőnyék Fürged vadászat']}
        schema={schema}
      />
      <FullHero
        eyebrow="Küldetésünk"
        badge="Etika • Közösség • Természet"
        title="Hagyomány, felelősség és közösség 1996 óta"
        subtitle="A Felsőnyék-Fürgedi Vadásztársaság története a helyi földtulajdonosok összefogásával kezdődött. Azóta is a fenntartható vadgazdálkodás és a vadászati etika továbbadása határozza meg mindennapjainkat."
      />

      <section className="container grid lg:grid-cols-[1.1fr,0.9fr] gap-10 items-start">
        <div className="glass p-8 md:p-12 space-y-6">
          <span className="section-title">Rövid történetünk</span>
          <h1 className="text-3xl md:text-4xl font-semibold text-white leading-snug">
            Tolnai-dombsági élőhely, gondoskodó gazdálkodás
          </h1>
          <p className="muted">
            1996-ban helyi földtulajdonosok alapították a társaságot annak érdekében, hogy saját területükön gyakorolják a
            vadászati jogot és biztosítsák az élővilág fenntartható kezelését. A kezdetektől családias légkört ápolunk, a
            vadászati tapasztalatok generációkon át öröklődnek tovább.
          </p>
          <p className="muted">
            Vadászterületünk több mint 4 500 hektárnyi dombvidéki élőhelyet foglal magába, ahol erdők, szántók, gyümölcsösök
            és vizes élőhelyek mozaikja nyújt ideális feltételeket a nagy- és apróvadak számára. Vadföldjeink művelése, a
            sózók, itatók és szórók fenntartása, valamint a rendszeres állományfelmérések mind azt szolgálják, hogy
            egészséges és kiegyensúlyozott állományt őrizzünk meg.
          </p>
        </div>
        <div className="glass p-8 md:p-10 space-y-4">
          <span className="section-title">Értékeink</span>
          <ul className="muted space-y-3 text-sm leading-relaxed">
            <li>
              <strong className="text-white">Fenntartható vadgazdálkodás:</strong> hosszú távú szemlélet az élőhelyek
              megőrzéséért és a vadállomány egészségéért.
            </li>
            <li>
              <strong className="text-white">Etikus vadászati kultúra:</strong> a „Üdv a vadásznak, tisztelet a vadnak!” jelmondat nemcsak
              hagyomány, hanem iránymutatás.
            </li>
            <li>
              <strong className="text-white">Közösségi összefogás:</strong> szoros együttműködés földtulajdonosokkal,
              önkormányzatokkal és civil szervezetekkel.
            </li>
            <li>
              <strong className="text-white">Ifjúság támogatása:</strong> a fiatal vadászgenerációk képzése és mentorálása
              kiemelt feladatunk.
            </li>
          </ul>
        </div>
      </section>

      <section className="container grid lg:grid-cols-2 gap-10 items-start">
        <div className="glass p-8 md:p-10 space-y-5">
          <span className="section-title">Vadászati alapelveink</span>
          <h2 className="text-3xl font-semibold text-white">A természet és a közösség szolgálatában</h2>
          <p className="muted">
            Célunk, hogy a vadászat élményét a természet tiszteletére és a közösség erejére építve adjuk át. Vadgazdálkodási
            döntéseinket a fenntarthatóság, a vadállomány jóléte és a környezeti hatások minimalizálása vezérli.
          </p>
          <div className="grid-auto-fit">
            <div className="card">
              <h3 className="text-lg font-semibold text-white">Vadászati rend</h3>
              <p className="muted text-sm mt-2">
                Szigorúan követjük az éves vadgazdálkodási tervet, a fajlagos terheléshez igazodó kvótákkal.
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold text-white">Élőhely-gondozás</h3>
              <p className="muted text-sm mt-2">
                Vadföldjeinkkel saját takarmányunkat állítjuk elő, és rendszeres karbantartással óvjuk a természetes
                élőhelyeket.
              </p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold text-white">Közösségi munka</h3>
              <p className="muted text-sm mt-2">
                A tagság közös erőfeszítése nélkülözhetetlen: szórók, magaslesek és infrastruktúra karbantartása csapatmunka.
              </p>
            </div>
          </div>
        </div>
        <div className="glass p-8 md:p-10 space-y-5">
          <span className="section-title">Közösségünk</span>
          <h2 className="text-3xl font-semibold text-white">Társaság, amely összeköt generációkat</h2>
          <p className="muted">
            Tagjaink száma körülbelül 25 fő. A létszámot tudatosan tartjuk egyensúlyban, hogy a közösség családias maradjon,
            ugyanakkor biztosítsuk az utánpótlást a fiatal vadászok számára.
          </p>
          <p className="muted">
            Rendszeres társasvadászatokkal, szezonnyitó és -záró rendezvényekkel erősítjük a közösség kohézióját. Részt
            veszünk helyi eseményeken, együttműködünk önkormányzatokkal, és jelen vagyunk a térség közösségi életében.
          </p>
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
