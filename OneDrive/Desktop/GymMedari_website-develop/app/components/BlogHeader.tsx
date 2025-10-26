'use client'

import { useState } from 'react';
import Link from 'next/link';
import Logo from './Logo';

export default function BlogHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="sticky top-0 w-full z-50 bg-[#262626] border-b border-[var(--card-border)]">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <nav className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="flex items-center z-50">
            <Logo />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4 lg:gap-8">
            <Link href="/about" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors text-sm lg:text-base font-medium">
              About Us
            </Link>
            <Link href="/blog" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors text-sm lg:text-base font-medium">
              Blogs
            </Link>

            <button className="px-4 lg:px-6 py-2 lg:py-2.5 bg-transparent border-2 border-[var(--primary)] text-[var(--primary)] rounded-full font-semibold hover:bg-[var(--primary)] hover:text-black transition-all duration-300 hover:shadow-[0_0_20px_var(--glow-color)] text-sm lg:text-base">
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="relative z-50 w-10 h-10 flex flex-col items-center justify-center"
              aria-label="Toggle menu"
            >
              <span className={`block w-6 h-0.5 bg-[var(--primary)] transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-[var(--primary)] my-1 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-[var(--primary)] transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
            </button>
          </div>

          {/* Mobile Menu Overlay */}
          <div className={`md:hidden fixed inset-0 bg-[#171717] z-40 transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            <div className="flex flex-col items-center justify-center h-full gap-8">
              <Link
                href="/about"
                className="text-white text-2xl font-medium hover:text-[var(--primary)] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="/blog"
                className="text-white text-2xl font-medium hover:text-[var(--primary)] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Blogs
              </Link>
              <button
                className="px-8 py-3 bg-transparent border-2 border-[var(--primary)] text-[var(--primary)] rounded-full font-semibold hover:bg-[var(--primary)] hover:text-black transition-all duration-300 text-xl"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact Us
              </button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}