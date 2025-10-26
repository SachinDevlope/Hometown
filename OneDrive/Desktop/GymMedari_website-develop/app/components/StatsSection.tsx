'use client';

const stats = [
  { value: '50+', label: 'People pre-booked' },
  { value: '150+', label: 'People filled the form' },
  { value: '150+', label: 'Influencers joined' },
  { value: '1000+', label: 'People took the survey' },
];

export default function StatsSection() {
  return (
    <section className="py-16 sm:py-20 bg-black">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#c4ff00] mb-2 sm:mb-3">
                {stat.value}
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}