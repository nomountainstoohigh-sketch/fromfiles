
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

const Footer: React.FC = () => {
  const { language } = useLanguage();
  const text = translations[language].footer;
  
  return (
    <footer className="bg-[#41444B] text-[#DFD8C8]/70 py-6 border-t border-[#DFD8C8]/10">
      <div className="container mx-auto px-6 text-center">
        <p>&copy; {new Date().getFullYear()} {text.copyright}</p>
      </div>
    </footer>
  );
};

export default Footer;
