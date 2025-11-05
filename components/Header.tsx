
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

const Header: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const text = translations[language].header;

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  return (
    <header className="bg-[#DFD8C8]/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3" dir="ltr">
          {/* Logo Icon */}
          <div className="w-12 h-12 bg-[#41444B] rounded-lg flex items-center justify-center shadow-sm" aria-label="Ahmed Estate Logo">
             <span className="text-3xl font-bold text-[#DFD8C8]" style={{fontFamily: 'sans-serif'}}>A</span>
          </div>
          {/* Logo Text */}
          <div>
            <h1 className="text-xl font-bold text-[#41444B] tracking-[0.15em] leading-tight" style={{fontFamily: 'sans-serif'}}>AHMED.</h1>
            <p className="text-xl font-bold text-[#41444B] tracking-[0.15em] leading-tight" style={{fontFamily: 'sans-serif'}}>ESTATE</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="font-semibold text-[#41444B] px-4 py-2 rounded-lg hover:bg-[#41444B]/10 transition-colors duration-300"
              aria-label={language === 'ar' ? 'Switch to English' : 'التحويل إلى العربية'}
            >
              {language === 'ar' ? 'EN' : 'ع'}
            </button>
            <a 
              href="#contact" 
              className="bg-[#41444B] text-[#DFD8C8] font-semibold px-4 py-2 rounded-lg hover:brightness-90 transition-all duration-300"
            >
              {text.contact}
            </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
