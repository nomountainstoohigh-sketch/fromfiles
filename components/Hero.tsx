
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';


const Hero: React.FC = () => {
  const { language } = useLanguage();
  const text = translations[language].hero;

  return (
    <section 
      className="py-24 md:py-40 bg-[#41444B]"
      aria-labelledby="hero-title"
    >
      <div className="container mx-auto px-6 text-center">
        <h2 id="hero-title" className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white drop-shadow-lg">
          {text.title}
        </h2>
        <p className="mt-4 text-lg md:text-xl font-light max-w-3xl mx-auto text-[#DFD8C8]/95 drop-shadow-md">
          {text.subtitle}
        </p>
        {/* The button is updated to have a light background to contrast with the dark hero section. */}
        <a 
          href="#request-forms"
          className="mt-8 inline-block bg-[#DFD8C8] text-[#41444B] font-bold px-8 py-3 rounded-lg text-lg hover:bg-opacity-95 transition-all duration-300 hover:scale-105 shadow-lg"
        >
          {text.cta}
        </a>
      </div>
    </section>
  );
};

export default Hero;
