import React from 'react';
import { Header } from './Header';
import { Hero } from './Hero';
import { About } from './About';
import { Services } from './Services';
import { ProductOffer } from './ProductOffer';
import { WhyChooseUs } from './WhyChooseUs';
import { Testimonials } from './Testimonials';
import { FAQ } from './FAQ';
import { ContactForm } from './ContactForm';
import { Footer } from './Footer';
import { FloatingCTA } from './FloatingCTA';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <ProductOffer />
        <WhyChooseUs />
        <Testimonials />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
};