import React from 'react'
import FullHero from '../components/FullHero'
import SEO, { BASE_URL, SITE_NAME } from '../components/SEO'

const description =
  'Ismerd meg a Felsőnyék-Fürgedi Vadásztársaság vezetőségét, tisztségviselőit és bizottságait.'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${BASE_URL}/management#management`,
  url: `${BASE_URL}/management`,
  name: `Vezetőség | ${SITE_NAME}`,
  description
}

const boardMembers = [
  { role: 'Elnök', name: 'Soltész Gábor', phone: '+36 30 337 5313', email: 'solteszgabor79@gmail.com' },
  { role: 'Titkár', name: 'Csirke Ferenc' },
  { role: 'Gazdasági felelős', name: 'Bognár György' },
  { role: 'Vadászmester', name: 'Koczán Csaba', phone: '+36 30 551 6013' }
]

const professionalHunters = [
  { name: 'Hosek Zoltán Adrián', phone: '+36 30 904 3272' },
  { name: 'Koczán Csaba', phone: '+36 30 551 6013' }
]

export default function Management() {
  return (
    <div className="space-y-16">
      <SEO
        title="Vezetőség"
        description={description}
        url="/management"
        keywords={['vadásztársaság vezetőség', 'Soltész Gábor elnök']}
        schema={schema}
      />
      <FullHero
        eyebrow="Tisztségviselők"
        badge="Csapat"
        title="Az egyesület vezetői és szakemberei"
        subtitle="A Felsőnyék-Fürgedi Vadásztársaság irányítását elkötelezett tisztségviselők végzik, akik a fenntartható vadgazdálkodásért és a közösségért dolgoznak."
      />

      <section className="container space-y-10">
        <div className="glass p-8 md:p-10 space-y-6">
          <span className="section-title">Vezetőség</span>
          <p className="muted">
            A vezetőség felügyeli a vadgazdálkodási terv betartását, a pénzügyi folyamatokat és a közösségi programok
            lebonyolítását. A tagokkal szoros együttműködésben dolgoznak, hogy a döntések minden érintett érdekét
            szolgálják.
          </p>
          <div className="grid lg:grid-cols-2 gap-4">
            {boardMembers.map((member) => (
              <div
                key={member.role}
                className="rounded-[18px] border border-white/10 bg-white/5 backdrop-blur px-5 py-4 space-y-2"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-slate-200/70">{member.role}</p>
                <p className="text-lg font-semibold text-white">{member.name}</p>
                {member.phone && (
                  <p className="muted text-sm">
                    Telefon:{' '}
                    <a href={`tel:${member.phone.replace(/\s+/g, '')}`}>{member.phone}</a>
                  </p>
                )}
                {member.email && (
                  <p className="muted text-sm">
                    E-mail: <a href={`mailto:${member.email}`}>{member.email}</a>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-8 md:p-10 space-y-6">
          <span className="section-title">Bizottságok</span>
          <h2 className="text-3xl font-semibold text-white">Felügyelő és fegyelmi testületek</h2>
          <p className="muted">
            A felügyelő bizottság a pénzügyi folyamatok átláthatóságáért felel, míg a fegyelmi bizottság a társaság
            szabályzatainak betartását ellenőrzi. Mindkét testület tagjait a közgyűlés választja, a tagok felé rendszeres
            beszámolási kötelezettséggel.
          </p>
        </div>

        <div className="glass p-8 md:p-10 space-y-6">
          <span className="section-title">Hivatásos vadászok</span>
          <h2 className="text-3xl font-semibold text-white">Mindennapi működés és terepi szakértelem</h2>
          <p className="muted">
            Hivatásos vadászaink irányítják az élőhely-karbantartást, a vadföldek művelését, a vadkárok megelőzését és a
            vendégvadászatok szakmai kíséretét. Ők felelnek a terep folyamatos megfigyeléséért és a vadállomány védelméért.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {professionalHunters.map((hunter) => (
              <div key={hunter.name} className="rounded-[16px] border border-white/10 bg-white/5 px-5 py-4">
                <p className="text-lg font-semibold text-white">{hunter.name}</p>
                <p className="muted text-sm mt-1">
                  Telefon: <a href={`tel:${hunter.phone.replace(/\s+/g, '')}`}>{hunter.phone}</a>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
