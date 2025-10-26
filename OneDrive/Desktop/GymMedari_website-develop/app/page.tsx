'use client'

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SurveySection from './components/SurveySection';
import FitnessCalculator from './components/FitnessCalculator';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function Home() {

  return (
    <>
      <Header />
      <main className="overflow-x-hidden">
        <HeroSection />
        <SurveySection />
        <FitnessCalculator />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}