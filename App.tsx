
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import RequestForms from './components/RequestForms';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { translations } from './translations';


const AppContent: React.FC = () => {
  const { language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = translations[language].appTitle;
  }, [language]);

  return (
    <div className="min-h-screen bg-[#DFD8C8] text-[#41444B]">
      <Header />
      <main>
        <Hero />
        <About />
        <RequestForms />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}


// FIX: Explicitly pass the 'children' prop to the LanguageProvider component
// to resolve a TypeScript error where the prop was not being inferred correctly from JSX.
const App = () => {
  return (
    <LanguageProvider children={<AppContent />} />
  );
};

export default App;