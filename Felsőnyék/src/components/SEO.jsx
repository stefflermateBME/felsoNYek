import React from 'react'
import { Helmet } from 'react-helmet-async'

const SITE_NAME = 'Felsőnyék-Fürgedi Vadásztársaság'
const BASE_URL = 'https://felsonyek-furgedi-vadasztarsosag.web.app'
const DEFAULT_DESCRIPTION =
  'A Felsőnyék-Fürgedi Vadásztársaság hivatalos honlapja: hírek, tagsági információk, dokumentumok és közösségi élet.'
const DEFAULT_IMAGE = `${BASE_URL}/assets/logo.png`

const toAbsoluteUrl = (input) => {
  if (!input) {
    return BASE_URL
  }

  if (/^https?:\/\//i.test(input)) {
    return input
  }

  const normalizedPath = input.startsWith('/') ? input : `/${input}`
  return `${BASE_URL}${normalizedPath}`
}

export default function SEO({
  title,
  description,
  url,
  image,
  type = 'website',
  keywords,
  lang = 'hu',
  schema
}) {
  const pageTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  const pageDescription = description || DEFAULT_DESCRIPTION
  const pageUrl = toAbsoluteUrl(url)
  const imageUrl = image ? toAbsoluteUrl(image) : DEFAULT_IMAGE
  const keywordContent = Array.isArray(keywords) ? keywords.join(', ') : keywords
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${BASE_URL}#organization`,
      name: SITE_NAME,
      url: BASE_URL,
      logo: {
        '@type': 'ImageObject',
        url: DEFAULT_IMAGE
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${BASE_URL}#website`,
      url: BASE_URL,
      name: SITE_NAME,
      description: DEFAULT_DESCRIPTION
    }
  ]

  if (schema) {
    if (Array.isArray(schema)) {
      structuredData.push(...schema)
    } else {
      structuredData.push(schema)
    }
  }

  return (
    <Helmet htmlAttributes={{ lang, prefix: 'og: http://ogp.me/ns#' }}>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="robots" content="index,follow" />
      <meta name="author" content={SITE_NAME} />
      {keywordContent && <meta name="keywords" content={keywordContent} />}
      <meta name="theme-color" content="#166534" />
      <meta name="format-detection" content="telephone=no" />
      <link rel="canonical" href={pageUrl} />

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:locale" content="hu_HU" />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={`${SITE_NAME} embléma`} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={imageUrl} />

      {/* Structured data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  )
}

export { SITE_NAME, BASE_URL, DEFAULT_DESCRIPTION, DEFAULT_IMAGE }
