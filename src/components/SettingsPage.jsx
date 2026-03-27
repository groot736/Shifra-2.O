import React, { useContext, useState } from 'react'
import { MdClose, MdDelete, MdDownload, MdInfo, MdVolumeUp } from 'react-icons/md'
import { datacontext } from '../context/UserContext'
import { playSound } from '../utils/soundEffects'
import Toast from './Toast'
import './SettingsPage.css'

function SettingsPage() {
  const { 
    theme, 
    toggleTheme, 
    language, 
    changeLanguage, 
    voice, 
    changeVoice,
    chatHistory,
    clearChatHistory
  } = useContext(datacontext)

  const [showSettings, setShowSettings] = useState(false)
  const [speechRate, setSpeechRate] = useState(() => {
    return parseFloat(localStorage.getItem('shifra_speech_rate') || '1.0')
  })
  const [soundEnabled, setSoundEnabled] = useState(() => {
    return localStorage.getItem('shifra_sound_enabled') !== 'false'
  })
  const [toast, setToast] = useState(null)

  const handleSpeechRateChange = (value) => {
    setSpeechRate(value)
    localStorage.setItem('shifra_speech_rate', value)
    setToast({ message: `Speech speed set to ${(value * 100).toFixed(0)}%`, type: 'success' })
    setTimeout(() => setToast(null), 1500)
  }

  const handleSoundToggle = () => {
    const newSoundState = !soundEnabled
    setSoundEnabled(newSoundState)
    localStorage.setItem('shifra_sound_enabled', newSoundState)
    if(newSoundState) {
      playSound('success')
      setToast({ message: 'Sound effects enabled ✓', type: 'success' })
    } else {
      setToast({ message: 'Sound effects disabled', type: 'success' })
    }
    setTimeout(() => setToast(null), 1500)
  }

  const handleExportChat = () => {
    if (chatHistory.length === 0) {
      setToast({ message: 'Koi chat history nahi export karne ke liye', type: 'warning' })
      setTimeout(() => setToast(null), 2000)
      return
    }

    const chatText = chatHistory.map((chat, idx) => {
      return `${idx + 1}. Q: ${chat.userPrompt}\n   A: ${chat.aiResponse}\n   Time: ${chat.timestamp}\n`
    }).join('\n')

    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(chatText))
    element.setAttribute('download', 'shifra_chat_history.txt')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)

    setToast({ message: 'Chat exported! 📥', type: 'success' })
    setTimeout(() => setToast(null), 2000)
  }

  const handleClearHistory = () => {
    if (window.confirm('Kya sach mein sab chat history delete karna hai?')) {
      clearChatHistory()
      setToast({ message: 'Chat history deleted', type: 'success' })
      setTimeout(() => setToast(null), 1500)
    }
  }

  return (
    <>
      {/* Settings Toggle Button */}
      <button
        className='settings-toggle'
        onClick={() => setShowSettings(!showSettings)}
        title={showSettings ? 'Hide settings' : 'Open settings'}
      >
        ⚙️
      </button>

      {/* Settings Modal */}
      {showSettings && (
        <div className='settings-overlay' onClick={() => setShowSettings(false)}>
          <div className='settings-modal' onClick={(e) => e.stopPropagation()}>
            <div className='settings-header'>
              <h2>⚙️ Settings</h2>
              <button 
                className='settings-close'
                onClick={() => setShowSettings(false)}
              >
                <MdClose />
              </button>
            </div>

            <div className='settings-content'>
              {/* Display Settings */}
              <section className='settings-section'>
                <h3>🎨 Display</h3>
                
                <div className='setting-group'>
                  <label>Theme</label>
                  <button 
                    className={`theme-toggle-setting ${theme === 'dark' ? 'active' : ''}`}
                    onClick={toggleTheme}
                  >
                    {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
                  </button>
                </div>
              </section>

              {/* Audio Settings */}
              <section className='settings-section'>
                <h3>🔊 Audio</h3>

                <div className='setting-group'>
                  <label>Language</label>
                  <div className='button-group'>
                    {['en', 'hi', 'mix'].map((lang) => (
                      <button
                        key={lang}
                        className={`option-btn ${language === lang ? 'active' : ''}`}
                        onClick={() => changeLanguage(lang)}
                      >
                        {lang === 'en' ? '🇬🇧 EN' : lang === 'hi' ? '🇮🇳 HI' : '🔀 Mix'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className='setting-group'>
                  <label>Voice</label>
                  <div className='button-group'>
                    {['female', 'male'].map((v) => (
                      <button
                        key={v}
                        className={`option-btn ${voice === v ? 'active' : ''}`}
                        onClick={() => changeVoice(v)}
                      >
                        {v === 'female' ? '♀️ Female' : '♂️ Male'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className='setting-group'>
                  <label>Speech Speed</label>
                  <div className='slider-container'>
                    <input
                      type='range'
                      min='0.5'
                      max='2'
                      step='0.1'
                      value={speechRate}
                      onChange={(e) => handleSpeechRateChange(e.target.value)}
                      className='speed-slider'
                    />
                    <span className='speed-value'>{(speechRate * 100).toFixed(0)}%</span>
                  </div>
                  <small>0.5x - 2.0x speed</small>
                </div>

                <div className='setting-group'>
                  <label>Sound Effects</label>
                  <button 
                    className={`sound-toggle ${soundEnabled ? 'active' : ''}`}
                    onClick={handleSoundToggle}
                    title='Toggle sound effects'
                  >
                    <MdVolumeUp /> {soundEnabled ? 'Enabled' : 'Disabled'}
                  </button>
                </div>
              </section>

              {/* Data Management */}
              <section className='settings-section'>
                <h3>💾 Data</h3>

                <div className='setting-group'>
                  <label>Chat History</label>
                  <p className='info-text'>Total chats: {chatHistory.length}</p>
                  <div className='data-buttons'>
                    <button 
                      className='export-btn'
                      onClick={handleExportChat}
                      title='Export chat as TXT file'
                    >
                      <MdDownload /> Export
                    </button>
                    <button 
                      className='delete-btn'
                      onClick={handleClearHistory}
                      title='Delete all chat history'
                    >
                      <MdDelete /> Clear
                    </button>
                  </div>
                </div>
              </section>

              {/* About */}
              <section className='settings-section'>
                <h3>ℹ️ About</h3>
                <div className='about-section'>
                  <p><strong>Shifra v2.0</strong></p>
                  <p>Your Advanced AI Voice Assistant</p>
                  <p className='about-text'>
                    Shifra is a voice-powered AI assistant that helps you with tasks, answers questions, and provides instant information.
                  </p>
                  <div className='version-info'>
                    <small>Made with ❤️ using React + Gemini AI</small>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </>
  )
}

export default SettingsPage
