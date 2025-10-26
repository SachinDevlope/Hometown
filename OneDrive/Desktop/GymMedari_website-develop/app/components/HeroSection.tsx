'use client';

import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#171717]">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
          style={{
            backgroundImage: 'url("/bg_image.jpg")',
          }}
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Inverted circular shape at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10 h-[500px] overflow-hidden">
        <div
          className="absolute left-1/2 transform -translate-x-1/2 bg-[#1F1F1F] rounded-full w-[1600px] h-[1440px] -bottom-[950px] sm:w-[1200px] sm:h-[1080px] sm:-bottom-[700px] md:w-[1000px] md:h-[900px] md:-bottom-[600px] lg:w-[1600px] lg:h-[1440px] lg:-bottom-[950px]"
        />
      </div>


      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col items-center">

        {/* wrapper with spacing */}
        <div className="flex flex-col items-center">

          {/* Logo with full circular background */}
          <div className="flex justify-center mt-5">
            <div className="relative w-[200px] h-[200px] sm:w-[280px] sm:h-[280px] md:w-[320px] md:h-[320px] bg-[#171717] rounded-full shadow-2xl flex items-center justify-center">
              {/* Logo and text container */}
              <div className="relative flex items-center gap-2 sm:gap-3">
                {/* Logo icon */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-18 md:h-18 flex-shrink-0">
                  <Image
                    src="/colored_logo.png"
                    alt="GymMedari Logo"
                    width={73}
                    height={73}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* GYMMEDARI text */}
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading text-white tracking-wider">
                  GYMMEDARI
                </h2>
              </div>
            </div>
          </div>

          {/* Coming Soon - Horizontal */}
          <div className="text-center mb-5 transform translate-y-[30px] sm:translate-y-[40px] md:translate-y-[50px] font-family: 'Bayon';">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
              <span className="text-white">COMING </span>
              <span className="text-[#C6FF00] neon-glow">SOON</span>
            </h1>
          </div>

          {/* Subheading */}
          <div className="w-full flex justify-center transform translate-y-[30px] sm:translate-y-[40px] md:translate-y-[50px] px-4">
            <p className="text-sm sm:text-base md:text-xl text-gray-300 max-w-3xl text-center leading-relaxed">
              All-in-one platform to manage members, schedules, staff, payments, and performance-from one clean dashboard.
            </p>
          </div>

          {/* CTA Button */}
          <button className="btn-primary group relative overflow-hidden transform translate-y-[30px] sm:translate-y-[40px] md:translate-y-[50px] m-10">
            <span className="relative z-10">Book your application</span>
          </button>
        </div>
      </div>
    </section>
  );
}