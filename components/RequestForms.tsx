
import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';


const RequestForms: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const { language } = useLanguage();
  const text = translations[language].requestForms;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    const recipientEmail = 'ahmed@ahmed.estate';
    const subject = activeTab === 'buy' 
        ? text.buyForm.emailSubject
        : text.sellForm.emailSubject;

    let body = `${text.emailBody.greeting}\n\n`;
    
    if (activeTab === 'buy') {
        body += `${text.buyForm.fullNameLabel}: ${formData.get('name')}\n`;
        body += `${text.buyForm.phoneLabel}: ${formData.get('phone')}\n`;
        body += `${text.buyForm.emailLabel}: ${formData.get('email') || text.notSpecified}\n`;
        body += `${text.buyForm.propertyTypeLabel}: ${formData.get('property-type')}\n`;
        body += `${text.buyForm.budgetLabel}: ${formData.get('budget') || text.notSpecified} ${text.currency}\n`;
        body += `${text.buyForm.cityLabel}: ${formData.get('city')}\n`;
        body += `${text.buyForm.areaLabel}: ${formData.get('area') || text.notSpecified} ${text.areaUnit}\n`;
        body += `${text.buyForm.notesLabel}:\n${formData.get('notes') || text.noNotes}\n`;
    } else { // sell
        body += `${text.sellForm.fullNameLabel}: ${formData.get('name')}\n`;
        body += `${text.sellForm.phoneLabel}: ${formData.get('phone')}\n`;
        body += `${text.sellForm.emailLabel}: ${formData.get('email') || text.notSpecified}\n`;
        body += `${text.sellForm.propertyTypeLabel}: ${formData.get('property-type')}\n`;
        body += `${text.sellForm.deedLabel}: ${formData.get('deed') || text.notSpecified}\n`;
        body += `${text.sellForm.locationLabel}: ${formData.get('location')}\n`;
        body += `${text.sellForm.areaLabel}: ${formData.get('area')} ${text.areaUnit}\n`;
        body += `${text.sellForm.priceLabel}: ${formData.get('price')} ${text.currency}\n`;
        body += `${text.sellForm.notesLabel}:\n${formData.get('notes') || text.noNotes}\n`;
    }

    const mailtoLink = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailtoLink;
  };
  
  const commonInputClasses = `w-full p-3 bg-[#DFD8C8]/50 border border-[#41444B]/20 rounded-lg focus:ring-2 focus:ring-[#41444B] focus:border-[#41444B] outline-none transition-all duration-300 placeholder:text-[#41444B]/50 ${language === 'ar' ? 'text-right' : 'text-left'}`;
  const commonLabelClasses = `block text-sm font-semibold mb-2 ${language === 'ar' ? 'text-right' : 'text-left'}`;

  const tabButtonClasses = (tabName: 'buy' | 'sell') => 
    `px-6 py-3 text-lg font-bold rounded-t-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#DFD8C8] focus:ring-[#41444B] ${
      activeTab === tabName 
        ? 'bg-[#41444B]/5 text-[#41444B]' 
        : 'bg-transparent text-[#41444B]/60 hover:text-[#41444B]'
    }`;

  const propertyTypes = text.propertyTypes;

  return (
    <section id="request-forms" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-[#41444B]">{text.title}</h3>
          <p className="mt-2 text-lg text-[#41444B]">{text.description}</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Tabs */}
          <div className="border-b border-[#41444B]/20">
            <nav className={`-mb-px flex ${language === 'ar' ? 'space-x-4 space-x-reverse' : 'space-x-4'}`} aria-label="Tabs">
              <button onClick={() => setActiveTab('buy')} className={tabButtonClasses('buy')} role="tab" aria-selected={activeTab === 'buy'}>
                {text.buyTab}
              </button>
              <button onClick={() => setActiveTab('sell')} className={tabButtonClasses('sell')} role="tab" aria-selected={activeTab === 'sell'}>
                {text.sellTab}
              </button>
            </nav>
          </div>

          {/* Form Content */}
          <div className="bg-[#41444B]/5 p-8 rounded-b-lg rounded-tl-lg">
            {activeTab === 'buy' && (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="buy-name" className={commonLabelClasses}>{text.buyForm.fullNameLabel}</label>
                    <input type="text" id="buy-name" name="name" required className={commonInputClasses} placeholder={text.buyForm.fullNamePlaceholder} />
                  </div>
                  <div>
                    <label htmlFor="buy-phone" className={commonLabelClasses}>{text.buyForm.phoneLabel}</label>
                    <input type="tel" id="buy-phone" name="phone" required className={commonInputClasses} placeholder={text.buyForm.phonePlaceholder} />
                  </div>
                </div>
                 <div>
                    <label htmlFor="buy-email" className={commonLabelClasses}>{text.buyForm.emailLabel}</label>
                    <input type="email" id="buy-email" name="email" className={commonInputClasses} placeholder={text.buyForm.emailPlaceholder} />
                  </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                    <label htmlFor="buy-property-type" className={commonLabelClasses}>{text.buyForm.propertyTypeLabel}</label>
                    <select id="buy-property-type" name="property-type" required className={commonInputClasses}>
                      <option>{propertyTypes.residential}</option>
                      <option>{propertyTypes.commercial}</option>
                      <option>{propertyTypes.agricultural}</option>
                      <option>{propertyTypes.industrial}</option>
                      <option>{propertyTypes.other}</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="buy-budget" className={commonLabelClasses}>{text.buyForm.budgetLabel}</label>
                    <input type="text" id="buy-budget" name="budget" className={commonInputClasses} placeholder={text.buyForm.budgetPlaceholder} />
                  </div>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                    <label htmlFor="buy-city" className={commonLabelClasses}>{text.buyForm.cityLabel}</label>
                    <input type="text" id="buy-city" name="city" required className={commonInputClasses} placeholder={text.buyForm.cityPlaceholder} />
                  </div>
                  <div>
                    <label htmlFor="buy-area" className={commonLabelClasses}>{text.buyForm.areaLabel}</label>
                    <input type="text" id="buy-area" name="area" className={commonInputClasses} placeholder={text.buyForm.areaPlaceholder} />
                  </div>
                </div>
                <div>
                  <label htmlFor="buy-notes" className={commonLabelClasses}>{text.buyForm.notesLabel}</label>
                  <textarea id="buy-notes" name="notes" rows={4} className={commonInputClasses} placeholder={text.buyForm.notesPlaceholder}></textarea>
                </div>
                <div>
                  <button type="submit" className="w-full bg-[#41444B] text-[#DFD8C8] font-bold py-3 px-6 rounded-lg hover:brightness-90 transition-all duration-300 text-lg">
                    {text.buyForm.submitButton}
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'sell' && (
               <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="sell-name" className={commonLabelClasses}>{text.sellForm.fullNameLabel}</label>
                    <input type="text" id="sell-name" name="name" required className={commonInputClasses} placeholder={text.sellForm.fullNamePlaceholder} />
                  </div>
                  <div>
                    <label htmlFor="sell-phone" className={commonLabelClasses}>{text.sellForm.phoneLabel}</label>
                    <input type="tel" id="sell-phone" name="phone" required className={commonInputClasses} placeholder={text.sellForm.phonePlaceholder} />
                  </div>
                </div>
                 <div>
                    <label htmlFor="sell-email" className={commonLabelClasses}>{text.sellForm.emailLabel}</label>
                    <input type="email" id="sell-email" name="email" className={commonInputClasses} placeholder={text.sellForm.emailPlaceholder} />
                  </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                    <label htmlFor="sell-property-type" className={commonLabelClasses}>{text.sellForm.propertyTypeLabel}</label>
                    <select id="sell-property-type" name="property-type" required className={commonInputClasses}>
                      <option>{propertyTypes.residential}</option>
                      <option>{propertyTypes.commercial}</option>
                      <option>{propertyTypes.agricultural}</option>
                      <option>{propertyTypes.industrial}</option>
                    </select>
                  </div>
                   <div>
                    <label htmlFor="sell-deed" className={commonLabelClasses}>{text.sellForm.deedLabel}</label>
                    <input type="text" id="sell-deed" name="deed" className={commonInputClasses} placeholder={text.sellForm.deedPlaceholder} />
                  </div>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                    <label htmlFor="sell-location" className={commonLabelClasses}>{text.sellForm.locationLabel}</label>
                    <input type="text" id="sell-location" name="location" required className={commonInputClasses} placeholder={text.sellForm.locationPlaceholder} />
                  </div>
                   <div>
                    <label htmlFor="sell-area" className={commonLabelClasses}>{text.sellForm.areaLabel}</label>
                    <input type="text" id="sell-area" name="area" required className={commonInputClasses} placeholder={text.sellForm.areaPlaceholder} />
                  </div>
                </div>
                <div>
                  <label htmlFor="sell-price" className={commonLabelClasses}>{text.sellForm.priceLabel}</label>
                  <input type="text" id="sell-price" name="price" required className={commonInputClasses} placeholder={text.sellForm.pricePlaceholder} />
                </div>
                <div>
                  <label htmlFor="sell-notes" className={commonLabelClasses}>{text.sellForm.notesLabel}</label>
                  <textarea id="sell-notes" name="notes" rows={4} className={commonInputClasses} placeholder={text.sellForm.notesPlaceholder}></textarea>
                </div>
                <div>
                  <button type="submit" className="w-full bg-[#41444B] text-[#DFD8C8] font-bold py-3 px-6 rounded-lg hover:brightness-90 transition-all duration-300 text-lg">
                    {text.sellForm.submitButton}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RequestForms;
