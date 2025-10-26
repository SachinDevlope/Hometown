'use client';

import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from 'react-icons/fa';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-900">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 mb-8 sm:mb-12">
          {/* Logo, description, and social icons */}
          <div className="col-span-1 mb-4 sm:mb-0">
            <Logo />
            <p className="text-gray-500 text-xs sm:text-sm mt-4 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur.
            </p>
            <div className="flex gap-2 sm:gap-3 mt-4">
              <a
                href="#"
                className="w-8 h-8 sm:w-10 sm:h-10 border border-[#C6FF00] rounded-full flex items-center justify-center text-[#C6FF00] hover:bg-[#C6FF00] hover:text-black transition"
              >
                <FaFacebookF className="w-3 h-3 sm:w-4 sm:h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 sm:w-10 sm:h-10 border border-[#C6FF00] rounded-full flex items-center justify-center text-[#C6FF00] hover:bg-[#C6FF00] hover:text-black transition"
              >
                <FaInstagram className="w-3 h-3 sm:w-4 sm:h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 sm:w-10 sm:h-10 border border-[#C6FF00] rounded-full flex items-center justify-center text-[#C6FF00] hover:bg-[#C6FF00] hover:text-black transition"
              >
                <FaYoutube className="w-3 h-3 sm:w-4 sm:h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 sm:w-10 sm:h-10 border border-[#C6FF00] rounded-full flex items-center justify-center text-[#C6FF00] hover:bg-[#C6FF00] hover:text-black transition"
              >
                <FaLinkedinIn className="w-3 h-3 sm:w-4 sm:h-4" />
              </a>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h3 className="text-white font-semibold mb-3 sm:mb-6 text-xs sm:text-sm uppercase tracking-wider">Menu</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li><Link href="/#" className="text-gray-500 hover:text-[#C6FF00] transition text-xs sm:text-sm">Our gyms</Link></li>
              <li><Link href="/#" className="text-gray-500 hover:text-[#C6FF00] transition text-xs sm:text-sm">Exercise</Link></li>
              <li><Link href="/#bmi-calculator" className="text-gray-500 hover:text-[#C6FF00] transition text-xs sm:text-sm">BMI Calculator</Link></li>
              <li><Link href="/blog" className="text-gray-500 hover:text-[#C6FF00] transition text-xs sm:text-sm">Blogs</Link></li>
              <li><Link href="/about" className="text-gray-500 hover:text-[#C6FF00] transition text-xs sm:text-sm">About Us</Link></li>
            </ul>
          </div>

          {/* Quick Link */}
          <div>
            <h3 className="text-white font-semibold mb-3 sm:mb-6 text-xs sm:text-sm uppercase tracking-wider">Quick Link</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li><Link href="/blog#blog-faq" className="text-gray-500 hover:text-[#C6FF00] transition text-xs sm:text-sm">FAQ</Link></li>
              <li><Link href="/#contact-form" className="text-gray-500 hover:text-[#C6FF00] transition text-xs sm:text-sm">Help</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom section with contact info and copyright */}
        <div className="border-t border-gray-900 pt-6 sm:pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
            <div>
              <h3 className="text-white font-semibold mb-3 sm:mb-4 text-xs sm:text-sm uppercase tracking-wider">Contact us</h3>
              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-gray-400 text-xs sm:text-sm">83405-42214</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-gray-400 text-xs sm:text-sm break-all">reachout@vdcottage.com</span>
                </div>
              </div>
            </div>

            <div className="text-left md:text-right">
              <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                To explore career opportunities mail your resume and portfolio at{' '}
                <a href="mailto:hr@vdcottage.com" className="text-[#C6FF00] hover:underline break-all">
                  hr@vdcottage.com
                </a>
              </p>
              <p className="text-gray-500 text-xs sm:text-sm mt-2 leading-relaxed">
                To get support related to any technical issue mail us at{' '}
                <a href="mailto:support@vdcottage.com" className="text-[#C6FF00] hover:underline break-all">
                  support@vdcottage.com
                </a>
              </p>
            </div>
          </div>
          <div className="border-t border-gray-900 mt-6 pt-6 sm:mt-8 sm:pt-8 flex flex-col sm:flex-row justify-between items-center text-gray-500 text-xs sm:text-sm">
            <p>© 2025 Gymmedari. All rights reserved.</p>
            <p className="mt-2 sm:mt-0">
              A product of{' '}
              <a href="https://vdcottage.com" target="_blank" rel="noopener noreferrer" className="text-[#C6FF00] hover:underline">
                VDCottage
              </a>
            </p>
            <p className="mt-2 sm:mt-0">
              <Link href="#" className="hover:underline">Terms & Privacy</Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}