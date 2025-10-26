'use client'

import BlogHeader from '../components/BlogHeader'
import BlogHero from '../components/BlogHero'
import BlogCategories from '../components/BlogCategories'
import RecommendedSection from '../components/RecommendedSection'
import TrendingSection from '../components/TrendingSection'
import BlogFAQ from '../components/BlogFAQ'
import Footer from '../components/Footer'

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <BlogHeader />
      <BlogHero />
      
      <div className="container mx-auto px-6 md:px-12 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <RecommendedSection />
            <TrendingSection />
          </div>
          <aside className="lg:w-80">
            <BlogCategories />
          </aside>
        </div>
      </div>
      
      <BlogFAQ />
      <Footer />
    </div>
  )
}