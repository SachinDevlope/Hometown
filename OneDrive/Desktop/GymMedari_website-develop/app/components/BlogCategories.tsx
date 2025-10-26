'use client'

import { ChevronRight } from 'lucide-react'

export default function BlogCategories() {
  const categories = [
    { name: 'Mental Health', count: 24, active: true },
    { name: 'Healthy Eating', count: 18, active: false },
    { name: 'Mindfulness', count: 15, active: false },
    { name: 'Mental Health', count: 32, active: false },
    { name: 'Mental Health', count: 21, active: false },
    { name: 'Mental Health', count: 28, active: false },
  ]

  return (
    <div className="sticky top-24 mt-8 lg:mt-0">
      <div className="bg-[var(--card-bg)] rounded-xl border border-[var(--card-border)] p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6">Explore Topics</h2>
        
        <ul className="space-y-2 sm:space-y-3">
          {categories.map((category, index) => (
            <li key={index}>
              <button
                className={`w-full flex items-center justify-between p-2 sm:p-3 rounded-lg transition-all duration-300 text-sm sm:text-base ${
                  category.active
                    ? 'bg-[var(--primary)] text-black font-semibold'
                    : 'hover:bg-[var(--hover-bg)] text-[var(--text-primary)]'
                }`}
              >
                <div className="flex items-center gap-1 sm:gap-2">
                  <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>{category.name}</span>
                </div>
                <span className={`text-xs sm:text-sm ${category.active ? 'text-black/70' : 'text-[var(--text-secondary)]'}`}>
                  ({category.count})
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}