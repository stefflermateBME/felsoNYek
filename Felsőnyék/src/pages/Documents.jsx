import React from 'react'
import FullHero from '../components/FullHero'
import SEO, { BASE_URL, SITE_NAME } from '../components/SEO'

const description =
  'Letölthető beszámolók, közhasznúsági dokumentumok és hivatalos iratok a Felsőnyék-Fürgedi Vadásztársaságtól 2011-től napjainkig.'

const schema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${BASE_URL}/documents#documents`,
  url: `${BASE_URL}/documents`,
  name: `Dokumentumok | ${SITE_NAME}`,
  description
}

const reports = [
  { title: 'PK-141 beszámoló 2011', url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/PK-141%20besz%C3%A1mol%C3%B3%202011%C3%A9vr%C5%91l%20BESZ00128078.pdf' },
  { title: 'PK-141 beszámoló 2012', url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/PK-141%20besz%C3%A1mol%C3%B3%202012%C3%A9vr%C5%91l%20BESZ00128079.pdf' },
  { title: 'PK-141 beszámoló 2013', url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/PK-141%20besz%C3%A1mol%C3%B3%202013%C3%A9vr%C5%91l%20BESZ00128080.pdf' },
  { title: 'PK-141 beszámoló 2014', url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/PK-141%20besz%C3%A1mol%C3%B3%202014%C3%A9vr%C5%91l%20BESZ00149239.pdf' },
  { title: 'PK-141 beszámoló 2015', url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/PK-141%20besz%C3%A1mol%C3%B3%202015%C3%A9vr%C5%91l%20BESZ00174754.pdf' },
  { title: 'PK-241 beszámoló 2016', url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/PK-241%20besz%C3%A1mol%C3%B3%202016%C3%A9vr%C5%91l%20BESZ00188317.pdf' },
  { title: 'PK-341 beszámoló 2017', url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/PK_341%20besz%C3%A1mol%C3%B3%202017%C3%A9vr%C5%91l.pdf' },
  { title: 'PK-441 beszámoló 2018', url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/PK_441%20besz%C3%A1mol%C3%B3%202018%C3%A9vr%C5%91l.pdf' },
  { title: 'PK-541 beszámoló 2019', url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/PK-541%20besz%C3%A1mol%C3%B3%202019%C3%A9vr%C5%91l%20EB00324292.pdf' },
  { title: 'PK-641 beszámoló 2020', url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/PK_641%20besz%C3%A1mol%C3%B3%202020%C3%A9vr%C5%91l.pdf' },
  { title: 'PK-741 beszámoló 2021', url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/PK_741_18855472117_Fels%C3%B6ny%C3%A9k_F%C3%BCrgedi_Vad%C3%A1sz_Egyes%C3%BClet_2021%C3%A9vr%C5%91l.pdf' },
  { title: 'PK-841 beszámoló 2022', url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/kozzetetel%202022%20%C3%A9vr%C5%91l%20PK841.pdf' },
  { title: 'PK-1041 beszámoló 2024', url: 'https://ewk.hu/_userfiles_/felsonyekfurgedi-ve/PK-1041%202024%C3%A9vi%20besz%C3%A1mol%C3%B3.pdf' }
]

export default function Documents() {
  return (
    <div className="space-y-16">
      <SEO
        title="Dokumentumok"
        description={description}
        url="/documents"
        keywords={['vadásztársaság beszámoló', 'Felsőnyék Fürged közhasznúsági jelentés']}
        schema={schema}
      />
      <FullHero
        eyebrow="Átlátható működés"
        badge="Dokumentumok"
        title="Közzétett dokumentumok és beszámolók"
        subtitle="A Felsőnyék-Fürgedi Vadásztársaság valamennyi hivatalos beszámolója és közhasznúsági dokumentuma elérhető és letölthető innen."
      />

      <section className="container space-y-10">
        <div className="glass p-8 md:p-10 space-y-4">
          <h1 className="text-3xl font-semibold text-white">Mit találsz itt?</h1>
          <p className="muted">
            A társaság működésének legfontosabb dokumentumai: éves beszámolók, közhasznúsági jelentések, pénzügyi kimutatások.
            A fájlok PDF formátumban érhetők el, a bírósági nyilvántartásban szereplő verziókkal megegyező tartalommal.
          </p>
        </div>

        <div className="glass p-6 md:p-8">
          <h2 className="text-2xl font-semibold text-white">Éves beszámolók</h2>
          <p className="muted text-sm mt-2">
            A dokumentumok új böngészőablakban nyílnak meg. Amennyiben az adott évnél frissített változat jelenik meg, azt egyből jelezzük.
          </p>
          <ul className="mt-6 space-y-3">
            {reports.map((report) => (
              <li key={report.title} className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 rounded-[16px] border border-white/10 bg-white/5 px-4 py-3">
                <span className="font-medium text-white">{report.title}</span>
                <a
                  className="text-[#ffe2a3] hover:text-white text-sm transition-colors"
                  href={report.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Megnyitás (PDF)
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
