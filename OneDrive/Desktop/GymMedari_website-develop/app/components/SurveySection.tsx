'use client';

import Image from 'next/image';

export default function SurveySection() {
  return (
    <section className="py-16 sm:py-20 bg-[#1F1F1F] relative">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center ">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 uppercase">
          Meanwhile you can help us make it <span className="text-[#C6FF00]">better</span> by
        </h2>
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 uppercase">
          taking a <span className="text-[#C6FF00]">short survey</span>
        </h3>
        <p className="text-gray-400 mb-6 sm:mb-8 md:mb-10 text-xs sm:text-sm md:text-base max-w-xl mx-auto px-4">
          Simply scan the QR code below to go to the survey page. It will take 2-5 mins to complete.
        </p>

        {/* Phone mockup with QR code */}

        <div className="relative flex justify-center mb-10">
          {/* Glow effect */}
          <div className="absolute inset-x-[10%] inset-y-[40%] bg-[#C6FF00] blur-2xl rounded-3x1"></div>
          <div className="relative scale-75 sm:scale-90 md:scale-00">
            {/* Phone mockup */}
            <div className="bg-transparent">
              <Image
                src="/qr-iphone.svg"
                alt="Survey QR Code"
                width={200}
                height={400}
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

        <p className="text-gray-500 mb-6 text-base uppercase">OR</p>

        <button className="btn-primary px-8 py-3 text-sm">
          Go to survey form
        </button>
      </div>
    </section>
  );
}