import React from 'react'
import FullHero from '../components/FullHero'
import SEO, { BASE_URL, SITE_NAME } from '../components/SEO'
import Reveal from '../components/Reveal'
import NewsCard from '../components/NewsCard'
import { newsItems } from '../data/news'

const description =
  'Friss hírek, események és beszámolók a Felsőnyék-Fürgedi Vadásztársaság életéből.'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${BASE_URL}/news#news`,
  url: `${BASE_URL}/news`,
  name: `Hírek | ${SITE_NAME}`,
  description,
  hasPart: newsItems.map((item) => ({
    '@type': 'NewsArticle',
    headline: item.title,
    datePublished: item.date,
    mainEntityOfPage: `${BASE_URL}/news#${item.id}`,
    image: item.image ? `${BASE_URL}${item.image}` : undefined,
    description: item.summary,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: BASE_URL
    }
  }))
}

export default function News() {
  const sortedNews = [...newsItems].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  )

  return (
    <div className="space-y-16">
      <SEO
        title="Hírek"
        description={description}
        url="/news"
        keywords={['vadászhírek', 'Felsőnyék Fürged események', 'vadgazdálkodási terv']}
        schema={structuredData}
      />
      <FullHero
        eyebrow="Közösségi hírek"
        badge="Aktuális"
        title="Friss hírek és beszámolók"
        subtitle="Közgyűlések, vadgazdálkodási fejlesztések és terepi események egy helyen összegyűjtve, hogy nyomon követhesd társaságunk mindennapjait."
      />

      <section className="container">
        <div className="glass p-8 md:p-10 space-y-6">
          <h1 className="text-3xl font-semibold text-white">Legutóbbi események</h1>
          <div className="space-y-6">
            {sortedNews.map((item) => (
              <Reveal key={item.id}>
                <NewsCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
