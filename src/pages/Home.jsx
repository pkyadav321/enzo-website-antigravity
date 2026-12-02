import React from 'react';
import Hero from '../components/Hero';
import Portfolio from '../components/Portfolio';
import ClientLogos from '../components/ClientLogos';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Process from '../components/Process';
import CitiesSection from '../components/CitiesSection';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';

const Home = () => (
  <>
    <Hero />
    <Portfolio />
    <ClientLogos />
    <Services />
    <WhyChooseUs />
    <Process />
    <CitiesSection />
    <Testimonials />
    <FAQ />
    <Contact />
  </>
);

export default Home;
