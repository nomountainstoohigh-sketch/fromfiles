
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

const About: React.FC = () => {
  const { language } = useLanguage();
  const text = translations[language].about;

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-3xl font-bold mb-4 text-[#41444B]">{text.title}</h3>
        <p className="max-w-3xl mx-auto text-lg text-[#41444B] leading-relaxed">
          {text.description}
        </p>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6">
            <div className="flex justify-center mb-4">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#41444B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
               </svg>
            </div>
            <h4 className="text-xl font-semibold mb-2">{text.feature1.title}</h4>
            <p className="text-[#41444B]/75">{text.feature1.description}</p>
          </div>
          <div className="p-6">
             <div className="flex justify-center mb-4">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#41444B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                 <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
               </svg>
            </div>
            <h4 className="text-xl font-semibold mb-2">{text.feature2.title}</h4>
            <p className="text-[#41444B]/75">{text.feature2.description}</p>
          </div>
          <div className="p-6">
             <div className="flex justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-[#41444B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
             </div>
            <h4 className="text-xl font-semibold mb-2">{text.feature3.title}</h4>
            <p className="text-[#41444B]/75">{text.feature3.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
