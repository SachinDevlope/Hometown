'use client'

import Image from 'next/image'
import { Clock, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { text } from 'stream/consumers'
import Link from 'next/link'

export default function BlogHero() {
  const [activeTab, setActiveTab] = useState('popular')

  const blogPosts = [
    {
      id: 1,
      title: "Building Muscle After 40: A Complete Guide",
      date: "date",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=400&fit=crop"
    },
    {
      id: 2,
      title: "Building Muscle After 40: A Complete Guide",
      date: "date",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop"
      
    },
    {
      id: 3,
      title: "Building Muscle After 40: A Complete Guide",
      date: "date",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop"
    },
    {
      id: 4,
      title: "Building Muscle After 40: A Complete Guide",
      date: "date",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop"
    }
  ]

  return (
    <section className="w-full py-16 bg-[var(--dark-gg)]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Featured Blog Card */}
          <Link href="/blog/mental-health" className="relative rounded-2xl overflow-hidden bg-[var(--card-bg)] border border-[var(--card-border)] group cursor-pointer w-full lg:w-[60vw] block">
            <div className="relative h-64 sm:h-80 md:h-96 lg:h-full">
              <Image
                src="/cover-img.jpg"
                alt="Mind-Muscle Connection"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/90 group-hover:via-black/60 transition-all duration-300" />
              
              {/* Hover overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-lg sm:text-xl font-semibold uppercase tracking-wider">Click for more</span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
                <span className="inline-block px-3 py-1 sm:px-4 sm:py-2 mb-3 sm:mb-5 bg-[var(--primary)] text-black font-semibold rounded-full text-xs sm:text-sm">
                  Mental Health
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 sm:mb-4 leading-tight">
                  THE MIND-MUSCLE CONNECTION: TRAINING YOUR <br className="hidden sm:block" />
                  BRAIN
                </h2>
                <div className="flex items-center gap-4 sm:gap-6 text-gray-300 text-xs sm:text-base">
                  <span>June 20, 2025</span>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>8 min read</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 ml-auto group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </div>
          </Link>

          {/* Sidebar with Popular/Recent posts */}
          <div className="bg-[#2a2a2a] rounded-2xl p-4 sm:p-6 w-full lg:w-[30vw]">
            {/* Tab buttons */}
            <div className="flex gap-3 sm:gap-4 mb-4 sm:mb-6">
              <button
                onClick={() => setActiveTab('popular')}
                className={`px-4 py-1.5 sm:px-6 sm:py-2 rounded-full font-medium transition-all text-sm sm:text-base ${
                  activeTab === 'popular'
                    ? 'bg-[var(--primary)] text-black'
                    : 'bg-transparent text-gray-400 border border-gray-600'
                }`}
              >
                Popular
              </button>
              <button
                onClick={() => setActiveTab('recent')}
                className={`px-4 py-1.5 sm:px-6 sm:py-2 rounded-full font-medium transition-all text-sm sm:text-base ${
                  activeTab === 'recent'
                    ? 'bg-[var(--primary)] text-black'
                    : 'bg-transparent text-gray-400 border border-gray-600'
                }`}
              >
                Recent
              </button>
            </div>

            {/* Blog posts list */}
            <div className="space-y-3 sm:space-y-4">
              {blogPosts.map((post) => (
                <div key={post.id} className="group cursor-pointer">
                  <div className="flex gap-3 sm:gap-4 items-start">
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden ">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 mt-2 sm:mt-4">
                      <h3 className="text-white text-sm sm:text-base group-hover:text-[var(--primary)] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-gray-500 text-xs">{post.date}</p>
                    </div>
                  </div>
                  {post.id !== 4 && (
                    <div className="mt-3 sm:mt-4 border-b border-gray-700"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}