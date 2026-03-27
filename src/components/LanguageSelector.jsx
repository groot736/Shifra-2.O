import React, { useContext } from 'react'
import { IoLanguage } from 'react-icons/io5'
import { datacontext } from '../context/UserContext'
import './LanguageSelector.css'

function LanguageSelector() {
  const { language, changeLanguage } = useContext(datacontext)

  return (
    <div className='language-selector'>
      <div className='language-label'>
        <IoLanguage /> Language
      </div>
      
      <div className='language-options'>
        <button
          className={`lang-btn ${language === 'en' ? 'active' : ''}`}
          onClick={() => changeLanguage('en')}
          title='English'
        >
          🇺🇸 EN
        </button>
        
        <button
          className={`lang-btn ${language === 'hi' ? 'active' : ''}`}
          onClick={() => changeLanguage('hi')}
          title='Hindi'
        >
          🇮🇳 HI
        </button>
        
        <button
          className={`lang-btn ${language === 'mix' ? 'active' : ''}`}
          onClick={() => changeLanguage('mix')}
          title='Hinglish'
        >
          🔀 MIX
        </button>
      </div>
    </div>
  )
}

export default LanguageSelector
