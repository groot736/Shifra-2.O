import React, { useContext } from 'react'
import { MdBrightness4, MdBrightness7 } from 'react-icons/md'
import { GiSpeaker } from 'react-icons/gi'
import { IoLanguage } from 'react-icons/io5'
import { datacontext } from '../context/UserContext'
import './ControlPanel.css'

function ControlPanel() {
  const { theme, toggleTheme, language, changeLanguage, voice, changeVoice } = useContext(datacontext)

  return (
    <div className='control-panel'>
      {/* Theme Toggle */}
      <button 
        className='control-btn theme-btn'
        onClick={toggleTheme}
        title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
      >
        {theme === 'dark' ? <MdBrightness7 /> : <MdBrightness4 />}
      </button>

      {/* Language Selector */}
      <div className='control-group'>
        <div className='control-label'>
          <IoLanguage />
          <span>Language</span>
        </div>
        <div className='control-options'>
          {['en', 'hi', 'mix'].map((lang) => (
            <button
              key={lang}
              className={`control-option ${language === lang ? 'active' : ''}`}
              onClick={() => changeLanguage(lang)}
              title={lang === 'en' ? 'English' : lang === 'hi' ? 'Hindi' : 'Hinglish'}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Voice Selector */}
      <div className='control-group'>
        <div className='control-label'>
          <GiSpeaker />
          <span>Voice</span>
        </div>
        <div className='control-options'>
          {['female', 'male'].map((v) => (
            <button
              key={v}
              className={`control-option ${voice === v ? 'active' : ''}`}
              onClick={() => changeVoice(v)}
              title={v === 'female' ? 'Female Voice' : 'Male Voice'}
            >
              {v === 'female' ? '♀️' : '♂️'}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ControlPanel
