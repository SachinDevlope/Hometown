'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

export default function BlogFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "What is Gymmedari app?",
      answer: "Gymmedari is an all-in-one gym management platform that helps manage members, schedules, staff, payments, and performance tracking from a single dashboard. It streamlines gym operations and enhances member experience."
    },
    {
      question: "How does it work?",
      answer: "Our platform integrates all aspects of gym management into one unified system. You can track member attendance, manage class schedules, process payments, monitor equipment usage, and generate detailed performance reports all from one intuitive interface."
    },
    {
      question: "How to get onboarded?",
      answer: "Getting started is simple! Sign up for an account, follow our guided setup process to configure your gym details, import your member database, set up your class schedules, and you're ready to go. Our support team is available to assist you throughout the onboarding process."
    },
    {
      question: "What are the benefits?",
      answer: "Gymmedari offers numerous benefits including automated billing, real-time analytics, member engagement tools, staff management, equipment tracking, customizable workout plans, and mobile app access for both gym owners and members. Save time, reduce costs, and improve member satisfaction."
    }
  ]

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="blog-faq" className="py-12 sm:py-16 bg-[var(--dark-gg)]">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12 text-center">FAQ</h2>

        <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[var(--card-bg)] rounded-lg border border-[var(--card-border)] overflow-hidden"
            >
              <button
                onClick={() => toggleQuestion(index)}
                className="w-full px-4 py-3 sm:px-6 sm:py-4 flex items-center justify-between text-left hover:bg-[var(--hover-bg)] transition-colors"
              >
                <span className="text-sm sm:text-base font-medium text-[var(--text-primary)]">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--primary)]" />
                ) : (
                  <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--text-secondary)]" />
                )}
              </button>

              {openIndex === index && (
                <div className="px-4 pb-3 sm:px-6 sm:pb-4">
                  <p className="text-[var(--text-secondary)] text-xs sm:text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}