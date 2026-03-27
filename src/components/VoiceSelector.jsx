import React, { useContext } from 'react'
import { GiSpeaker } from 'react-icons/gi'
import { datacontext } from '../context/UserContext'
import './VoiceSelector.css'

function VoiceSelector() {
  const { voice, changeVoice } = useContext(datacontext)

  return (
    <div className='voice-selector'>
      <div className='voice-label'>
        <GiSpeaker /> Voice
      </div>
      
      <div className='voice-options'>
        <button
          className={`voice-btn ${voice === 'female' ? 'active' : ''}`}
          onClick={() => changeVoice('female')}
          title='Female Voice'
        >
          👩 Female
        </button>
        
        <button
          className={`voice-btn ${voice === 'male' ? 'active' : ''}`}
          onClick={() => changeVoice('male')}
          title='Male Voice'
        >
          👨 Male
        </button>
      </div>
    </div>
  )
}

export default VoiceSelector
