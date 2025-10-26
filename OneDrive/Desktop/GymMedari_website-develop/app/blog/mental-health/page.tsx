'use client'

import { ArrowLeft, Calendar } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import BlogHeader from '@/app/components/BlogHeader'
import Footer from '@/app/components/Footer'

export default function MentalHealthPost() {
  const relatedPosts = [
    {
      title: "Building Muscle After 40: A Complete Guide",
      date: "Date",
      image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=400&fit=crop"
    },
    {
      title: "Building Muscle After 40: A Complete Guide",
      date: "Date",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop"
    },
    {
      title: "Building Muscle After 40: A Complete Guide",
      date: "Date",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop"
    },
    {
      title: "Building Muscle After 40: A Complete Guide",
      date: "Date",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop"
    }
  ]

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <BlogHeader />

      <main className="container mx-auto px-6 md:px-12 py-8">
        <Link href="/blog" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Blog
        </Link>

        <div className="flex flex-col lg:flex-row gap-12">
          <article className="flex-1 max-w-4xl">
            <div className="mb-6">
              <span className="inline-block px-4 py-1 bg-[var(--primary)] text-black text-sm font-semibold rounded-full mb-4">
                Mental Health
              </span>

              <h1 className="text-4xl md:text-5xl font-bold mb-4 uppercase">
                The Mind-Muscle Connection: Training Your Brain
              </h1>

              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <span>June 20, 2025</span>
                <span>•</span>
                <span>8 min read</span>
              </div>
            </div>

            <div className="relative w-full h-[500px] mb-12 rounded-xl overflow-hidden">
              <Image
                src="/gym-lady.jpg"
                alt="Woman exercising with dumbbells"
                width={1120}
                height={500}
                className="object-cover h-200 w-full"
                priority
              />
            </div>

            <div className="prose prose-invert max-w-none">
              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-6 uppercase">Introduction:</h2>
                <p className="text-gray-300 leading-relaxed mb-6">
                  When it comes to building strength and improving performance, most people focus solely on reps, sets,
                  and weights. But there&apos;s a secret weapon that many overlook: the mind-muscle connection. This
                  technique isn&apos;t just for pros—whether you&apos;re lifting dumbbells or doing bodyweight squats, training your
                  brain to engage your muscles with more intent can transform your workouts.
                </p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-6 uppercase">What is the Mind-Muscle Connection?</h2>
                <p className="text-gray-300 leading-relaxed mb-6 ">
                  The mind-muscle connection (MMC) refers to the conscious and intentional focus on a specific muscle
                  as you contract it during an exercise. Instead of just going through the motions, you&apos;re mentally in the
                  muscle, feeling it activate and move.
                </p>
                <p className="text-gray-300 leading-relaxed mb-6">
                  When done correctly, this mental focus increases muscle fiber recruitment, improves control, and
                  enhances form.
                </p>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-6 uppercase">Why It Matters:</h2>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span><strong>Better Muscle Activation:</strong> Engaging the right muscles leads to better strength and size gains.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span><strong>Injury Prevention:</strong> Focus helps correct your form and avoid strain.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span><strong>Stronger Neural Pathways:</strong> Like learning a skill, the more you train your brain to connect with your body, the better you perform over time.</span>
                  </li>
                </ul>
              </section>

              <section className="mb-12">
                <h2 className="text-2xl font-bold mb-6 uppercase">Tips to Improve Your Mind-Muscle Connection:</h2>

                <div className="space-y-6 text-gray-300">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">1. Slow Down the Movement</h3>
                    <p>Take time with each rep. Slower reps allow you to feel the stretch and contraction better.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">2. Warm Up with Light Weights</h3>
                    <p>Use lighter weights to &quot;wake up&quot; the muscles and practice perfect form with full control.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">3. Visualize the Muscle Working</h3>
                    <p>Picture your bicep contracting during curls, or your glutes firing in squats. Mental imagery improves focus.</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-2">4. Eliminate Distractions</h3>
                    <p>No phones, no talking. Create a focused environment where your brain is in sync with your body.</p>
                  </div>
                </div>
              </section>
            </div>
          </article>

          <aside className="lg:w-80">
            <div className="sticky top-24">
              <div className="flex gap-4 mb-8">
                <button className="flex-1 px-6 py-3 bg-[var(--primary)] text-black font-semibold rounded-lg hover:opacity-90 transition-opacity">
                  Popular
                </button>
                <button className="flex-1 px-6 py-3 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-700 transition-colors">
                  Recent
                </button>
              </div>

              <div className="space-y-4">
                {relatedPosts.map((post, index) => (
                  <Link
                    key={index}
                    href="#"
                    className="flex gap-4 p-3 rounded-lg hover:bg-gray-900 transition-colors group"
                  >
                    <div className="relative w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold mb-1 line-clamp-2 group-hover:text-[var(--primary)] transition-colors">
                        {post.title}
                      </h3>
                      <span className="text-xs text-gray-500">{post.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}