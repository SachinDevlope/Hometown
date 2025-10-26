'use client'

import Image from 'next/image'
import { Clock, User, MessageCircle, Eye } from 'lucide-react'

interface BlogCardProps {
  title: string
  description: string
  author: string
  date: string
  readTime: string
  comments?: number
  views?: number
  image: string
  category: string
  categoryColor?: string
}

export default function BlogCard({
  title,
  description,
  author,
  date,
  readTime,
  comments = 0,
  views = 0,
  image,
  category,
  categoryColor = 'var(--primary)'
}: BlogCardProps) {
  return (
    <article className="group bg-[var(--card-bg)] rounded-xl overflow-hidden border border-[var(--card-border)] hover:border-[var(--primary)] transition-all duration-300 hover:shadow-lg">
      <div className="relative h-40 sm:h-48 md:h-56 overflow-hidden bg-[var(--dark-secondary)]">
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
        <span
          className="absolute top-3 left-3 sm:top-4 sm:left-4 px-2 py-0.5 sm:px-3 sm:py-1 text-xs font-semibold rounded-full z-20 bg-[var(--primary)] text-black"
        >
          {category}
        </span>
      </div>
      
      <div className="p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 line-clamp-2 group-hover:text-[var(--primary)] transition-colors">
          {title}
        </h3>
        
        <p className="text-[var(--text-secondary)] text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
          {description}
        </p>
        
        <div className="flex items-center justify-between text-xs text-[var(--text-secondary)] flex-wrap gap-y-2">
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-1">
              <User className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
              <span>{readTime}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-3">
            {comments > 0 && (
              <div className="flex items-center gap-1">
                <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>{comments}</span>
              </div>
            )}
            {views > 0 && (
              <div className="flex items-center gap-1">
                <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>{views}</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-[var(--card-border)]">
          <span className="text-xs text-[var(--text-secondary)]">{date}</span>
        </div>
      </div>
    </article>
  )
}