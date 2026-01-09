import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import './LanguageSwitcher.css';

const LanguageSwitcher = () => {
  const { language, changeLanguage } = useLanguage();

  return (
    <div className="language-switcher">
      <button
        className={`lang-btn ${language === 'en' ? 'active' : ''}`}
        onClick={() => changeLanguage('en')}
        aria-label="English"
      >
        EN
      </button>
      <button
        className={`lang-btn ${language === 'arm' ? 'active' : ''}`}
        onClick={() => changeLanguage('arm')}
        aria-label="Armenian"
      >
        ARM
      </button>
    </div>
  );
};

export default LanguageSwitcher;

