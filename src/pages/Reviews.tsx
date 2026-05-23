import Layout from '../components/Layout'
import ReviewsSection from '../components/ReviewsSection'
import SEO, { BreadcrumbSchema } from '../components/SEO'
import { Link } from 'react-router-dom'

const reviewsSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Пермь Асфальт 59",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "bestRating": "5",
    "worstRating": "1",
    "reviewCount": "127"
  }
}

export default function Reviews() {
  return (
    <Layout>
      <SEO
        title="Отзывы клиентов — Пермь Асфальт 59 | Рейтинг 4.9/5"
        description="Отзывы клиентов о компании Пермь Асфальт 59. Рейтинг 4.9 из 5 на основе 127 отзывов. Асфальтирование, тротуарная плитка, ямочный ремонт в Перми."
        canonical="/otzyvy"
        keywords="отзывы Пермь Асфальт 59, отзывы асфальтирование Пермь, рейтинг асфальт компания"
        schema={[
          BreadcrumbSchema([{ name: 'Главная', url: '/' }, { name: 'Отзывы', url: '/otzyvy' }]),
          reviewsSchema,
        ]}
      />
      <div className="pt-28 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 mb-8 text-sm text-[#555] font-dm" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-amber-400 transition-colors">Главная</Link>
            <span>/</span>
            <span className="text-[#888]">Отзывы</span>
          </nav>
        </div>
        <ReviewsSection />
      </div>
    </Layout>
  )
}
