'use client';

import { useState, useEffect } from 'react';
import { FaExchangeAlt } from 'react-icons/fa';
import { translateText } from './actions';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'ar', name: 'Arabic' },
  { code: 'ru', name: 'Russian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'it', name: 'Italian' },
  { code: 'hi', name: 'Hindi' },
];

const Home = () => {
  const [fromLanguage, setFromLanguage] = useState('en');
  const [toLanguage, setToLanguage] = useState('es');
  const [text, setText] = useState('');
  const [translation, setTranslation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSwapLanguages = () => {
    setFromLanguage(toLanguage);
    setToLanguage(fromLanguage);
  };

  useEffect(() => {
    const debounceTimeout = setTimeout(() => {
      if (text) {
        setIsLoading(true);
        translateText(fromLanguage, toLanguage, text)
          .then((result) => {
            setTranslation(result);
          })
          .catch((error) => {
            console.error("Translation error on client:", error);
            setTranslation("An error occurred during translation.");
          })
          .finally(() => {
            setIsLoading(false);
          });
      } else {
        setTranslation('');
      }
    }, 200);

    return () => clearTimeout(debounceTimeout);
  }, [text, fromLanguage, toLanguage]);

  return (
    <div>
      <header className="header">
        <h1 className="text-xl font-bold">Translate</h1>
      </header>
      <main>
        <div className="language-bar">
          <div>
            {languages.map((lang) => (
              <button
                key={lang.code}
                className={`language-button ${fromLanguage === lang.code ? 'active' : ''}`}
                onClick={() => setFromLanguage(lang.code)}
              >
                {lang.name}
              </button>
            ))}
          </div>
          <button className="swap-button" onClick={handleSwapLanguages}>
            <FaExchangeAlt />
          </button>
          <div>
            {languages.map((lang) => (
              <button
                key={lang.code}
                className={`language-button ${toLanguage === lang.code ? 'active' : ''}`}
                onClick={() => setToLanguage(lang.code)}
              >
                {lang.name}
              </button>
            ))}
          </div>
        </div>
        <div className="translation-container">
          <div className="textarea-card">
            <textarea
              className="textarea"
              placeholder="Enter text"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>
          <div className="textarea-card">
            <div className="textarea">
              {isLoading ? 'Translating...' : translation}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
