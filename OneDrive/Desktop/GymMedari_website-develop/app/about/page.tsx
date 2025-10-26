'use client';

import Header from '../components/AboutHeader';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--dark-gg)] text-white">
      <Header/>
      <main className="pt-24 sm:pt-28 pb-12 sm:pb-16">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl">
          {/* Hero Section */}
          <section className="mb-16 sm:mb-20">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 sm:mb-8">ABOUT US</h1>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 mb-10 sm:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
                BUILT FOR <span className="text-[#C6FF00]">GYM OWNERS</span>, BY PEOPLE WHO UNDERSTAND{' '}
                <span className="text-[#C6FF00]">FITNESS</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
              <div>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                  At Platform Name!, we believe running a gym should be as strong and streamlined as the workouts it delivers. That's why we created a platform that empowers gym owners to manage everything in one place—without the stress, clutter, or spreadsheets.
                </p>
              </div>
              <div className="bg-gray-800 rounded-lg overflow-hidden h-48 sm:h-64">
                <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                  <span className="text-gray-500">
                    <img src="/team-image.jpg" alt="" />
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Second Section */}
          <section className="mb-16 sm:mb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
              <div className="bg-gray-800 rounded-lg overflow-hidden h-48 sm:h-64 order-2 md:order-1">
                <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                  <span className="text-gray-500">
                    <img src="dumble-image.jpg" alt="" />
                  </span>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                  We understand the unique challenges of running a fitness business—balancing classes, managing memberships, keeping track of staff, payments, communication, and more. Our goal? To simplify it all and help gym owners focus on what truly matters: growing their community and changing lives.
                </p>
              </div>
            </div>
          </section>

          {/* Mission & Vision Cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16 sm:mb-20">
            <div className="bg-[#C6FF00] text-black p-6 sm:p-8 rounded-lg">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-black/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Our Mission</h3>
              <p className="leading-relaxed text-sm sm:text-base">
                To empower fitness entrepreneurs with smart, easy-to-use tools that simplify operations and accelerate growth—whether you're managing one studio or a growing fitness chain.
              </p>
            </div>

            <div className="bg-[#C6FF00] text-black p-6 sm:p-8 rounded-lg">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-black/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Our Vision</h3>
              <p className="leading-relaxed text-sm sm:text-base">
                To become the go-to platform for gym management worldwide, helping fitness businesses scale with confidence and provide world-class member experiences.
              </p>
            </div>
          </section>

          {/* What We Stand For */}
          <section className="mb-16 sm:mb-20">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8 sm:mb-12">What We Stand For</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 sm:gap-x-20 gap-y-6 sm:gap-y-8">
              <div>
                <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">Simplicity:</h3>
                <p className="text-gray-300 text-sm sm:text-base">No learning curve. Just intuitive tools that work.</p>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">Performance:</h3>
                <p className="text-gray-300 text-sm sm:text-base">Fast, reliable technology that keeps your business running 24/7.</p>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">Support:</h3>
                <p className="text-gray-300 text-sm sm:text-base">A team that listens, responds, and helps you grow.</p>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">Innovation:</h3>
                <p className="text-gray-300 text-sm sm:text-base">Constant updates to keep your gym ahead of the curve.</p>
              </div>
            </div>
          </section>

          {/* Community Section */}
          <section className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12 relative overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-[#C6FF00]">
                  Join a Community of Forward-Thinking Gym Owners
                </h2>
                <p className="text-gray-300 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
                  We're proud to support a growing network of fitness professionals who are modernizing their gyms, saving time, and driving results. From personal trainers to large chains: Whether you're a solo trainer, a boutique studio, or a multi-location franchise—we're here to help you thrive.
                </p>
                <button className="px-6 py-2.5 sm:px-8 sm:py-3 bg-[#C6FF00] text-black rounded-full font-semibold hover:bg-[#b8f000] transition-all duration-300 hover:shadow-[0_0_20px_rgba(198,255,0,0.5)] text-sm sm:text-base">
                  Join Now
                </button>
              </div>
              <div className="bg-gray-700 rounded-lg overflow-hidden h-64 sm:h-80">
                <div className="w-full h-full bg-gray-600 flex items-center justify-center">
                  <span className="text-gray-500 text-sm sm:text-base">Community Image</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}