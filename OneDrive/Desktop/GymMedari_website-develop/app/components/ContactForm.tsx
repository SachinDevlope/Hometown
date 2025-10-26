'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    gymName: '',
    phone: '',
    email: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section id="contact-form" className="py-16 sm:py-20 lg:py-24 bg-[#1F1F1F]">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-2 sm:mb-3 uppercase">
          Help us reach you out
        </h2>
        <p className="text-center text-gray-400 mb-6 sm:mb-8 md:mb-10 text-xs sm:text-sm md:text-base">
          Fill up the form to help us get you know better
        </p>
        
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
            <div className="col-span-1">
              <label className="block text-white mb-1.5 sm:mb-2 md:mb-3 text-xs uppercase tracking-wider">Your name*</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full Name"
                className="w-full px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 md:py-3.5 bg-[#353830] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#C6FF00] focus:outline-none transition text-xs sm:text-sm"
                required
              />
            </div>
            
            <div className="col-span-1">
              <label className="block text-white mb-1.5 sm:mb-2 md:mb-3 text-xs uppercase tracking-wider">Your gym name</label>
              <input
                type="text"
                name="gymName"
                value={formData.gymName}
                onChange={handleChange}
                placeholder="Enter Your Gym Name"
                className="w-full px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 md:py-3.5 bg-[#353830] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#C6FF00] focus:outline-none transition text-xs sm:text-sm"
              />
            </div>
            
            <div className="col-span-1">
              <label className="block text-white mb-1.5 sm:mb-2 md:mb-3 text-xs uppercase tracking-wider">Phone number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 999-999-9999"
                className="w-full px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 md:py-3.5 bg-[#353830] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#C6FF00] focus:outline-none transition text-xs sm:text-sm"
              />
            </div>
            
            <div className="col-span-1">
              <label className="block text-white mb-1.5 sm:mb-2 md:mb-3 text-xs uppercase tracking-wider">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="eg: Ashok@example.com"
                className="w-full px-3 sm:px-4 md:px-5 py-2.5 sm:py-3 md:py-3.5 bg-[#353830] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:border-[#C6FF00] focus:outline-none transition text-xs sm:text-sm"
              />
            </div>
          </div>
          
          <div className="text-center">
            <button type="submit" className="btn-primary px-8 sm:px-10 md:px-12 text-xs sm:text-sm">
              Send
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}