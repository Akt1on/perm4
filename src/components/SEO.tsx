import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title: string
  description: string
  canonical: string
  keywords?: string
  ogImage?: string
  schema?: object
  noindex?: boolean
}

export default function SEO({
  title,
  description,
  canonical,
  keywords,
  ogImage = 'https://permasfalt.ru/og-image.jpg',
  schema,
  noindex = false,
}: SEOProps) {
  const fullUrl = canonical.startsWith('http') ? canonical : `https://permasfalt.ru${canonical}`

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      {noindex
        ? <meta name="robots" content="noindex, nofollow" />
        : <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      }
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="Пермь Асфальт 59" />
      <meta property="og:locale" content="ru_RU" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Schema.org */}
      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  )
}

// Common schemas
export const LocalBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://permasfalt.ru/#business",
  "name": "Пермь Асфальт 59",
  "alternateName": "PermaAsfalt",
  "description": "Профессиональное асфальтирование в Перми и Пермском крае с 2010 года",
  "telephone": "+7-999-126-30-70",
  "email": "info@permasfalt.ru",
  "url": "https://permasfalt.ru",
  "logo": "https://permasfalt.ru/favicon.svg",
  "image": "https://permasfalt.ru/og-image.jpg",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Шоссе Космонавтов, 328Л",
    "addressLocality": "Пермь",
    "addressRegion": "Пермский край",
    "postalCode": "614000",
    "addressCountry": "RU"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 58.0105,
    "longitude": 56.2502
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    "opens": "00:00",
    "closes": "23:59"
  },
  "priceRange": "от 300 ₽/м²",
  "currenciesAccepted": "RUB",
  "paymentAccepted": "Наличные, Банковский перевод",
  "areaServed": {
    "@type": "State",
    "name": "Пермский край"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "bestRating": "5",
    "worstRating": "1",
    "reviewCount": "127"
  },
  "foundingDate": "2010",
  "numberOfEmployees": { "@type": "QuantitativeValue", "value": 50 },
  "sameAs": [
    "https://wa.me/79991263070"
  ]
}

export const BreadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, i) => ({
    "@type": "ListItem",
    "position": i + 1,
    "name": item.name,
    "item": item.url.startsWith('http') ? item.url : `https://permasfalt.ru${item.url}`
  }))
})

export const ServiceSchema = (service: { title: string; description: string; price: string; slug: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": service.title,
  "description": service.description,
  "provider": {
    "@type": "LocalBusiness",
    "name": "Пермь Асфальт 59",
    "telephone": "+7-999-126-30-70"
  },
  "areaServed": "Пермь и Пермский край",
  "url": `https://permasfalt.ru/uslugi/${service.slug}`,
  "offers": {
    "@type": "Offer",
    "priceSpecification": {
      "@type": "UnitPriceSpecification",
      "price": service.price,
      "priceCurrency": "RUB"
    }
  }
})

export const FAQSchema = (items: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": items.map(item => ({
    "@type": "Question",
    "name": item.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": item.answer
    }
  }))
})
