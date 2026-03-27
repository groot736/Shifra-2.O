import React, { useContext, useState, useEffect } from 'react'
import { GiLightBulb } from 'react-icons/gi'
import { MdClose } from 'react-icons/md'
import { datacontext } from '../context/UserContext'
import './SmartSuggestions.css'

function SmartSuggestions() {
  const { takeCommand, aiResponse } = useContext(datacontext)
  const [suggestion, setSuggestion] = useState(null)

  useEffect(() => {
    const hour = new Date().getHours()
    let suggestions = []

    if (hour >= 5 && hour < 12) {
      // Morning (5am - 12pm)
      suggestions = [
        { icon: '🌅', text: 'Good Morning! Weather कैसा है?' },
        { icon: '☕', text: 'Coffee time! Motivational quote सुनो' },
        { icon: '📰', text: 'Today\'s news briefing' },
        { icon: '💪', text: 'Morning workout motivation' }
      ]
    } else if (hour >= 12 && hour < 17) {
      // Afternoon (12pm - 5pm)
      suggestions = [
        { icon: '🍽️', text: 'Lunch time! Recipe suggest करूँ?' },
        { icon: '😂', text: 'Break time! Joke सुनो' },
        { icon: '🎵', text: 'Music से refreshed हो जाओ' },
        { icon: '📊', text: 'Today\'s productivity stats' }
      ]
    } else if (hour >= 17 && hour < 21) {
      // Evening (5pm - 9pm)
      suggestions = [
        { icon: '🌆', text: 'Evening mode activated' },
        { icon: '🧘', text: 'Meditation time! Relax करो' },
        { icon: '📖', text: 'Story या poem सुनना चाहोगे?' },
        { icon: '🎬', text: 'Movie recommendation दूँ?' }
      ]
    } else {
      // Night (9pm - 5am)
      suggestions = [
        { icon: '🌙', text: 'Night mode! Sleep well content' },
        { icon: '😴', text: 'Bedtime story सुनो' },
        { icon: '🧘', text: 'Calm meditation के लिए' },
        { icon: '💤', text: 'Sleep music suggestions' }
      ]
    }

    const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)]
    setSuggestion(randomSuggestion)
  }, [])

  const handleSuggestionClick = () => {
    if (suggestion) {
      if (suggestion.text.includes('Weather')) {
        aiResponse('Tell me weather forecast for today')
      } else if (suggestion.text.includes('Joke')) {
        aiResponse('Tell me a funny joke')
      } else if (suggestion.text.includes('Music')) {
        aiResponse('Suggest me some good songs to listen')
      } else if (suggestion.text.includes('Motivation')) {
        aiResponse('Give me motivational quotes')
      } else if (suggestion.text.includes('Recipe')) {
        aiResponse('Suggest me a simple recipe')
      } else if (suggestion.text.includes('Meditation')) {
        aiResponse('Guide me through a 2 minute meditation')
      } else if (suggestion.text.includes('Story')) {
        aiResponse('Tell me an interesting short story')
      } else if (suggestion.text.includes('Movie')) {
        aiResponse('Recommend me a good movie to watch')
      } else if (suggestion.text.includes('Bedtime')) {
        aiResponse('Tell me a calming bedtime story')
      } else if (suggestion.text.includes('Sleep')) {
        aiResponse('Suggest calming music for sleep')
      } else {
        aiResponse(suggestion.text)
      }
      setSuggestion(null)
    }
  }

  if (!suggestion) return null

  return (
    <div className='smart-suggestion-container'>
      <div className='smart-suggestion'>
        <div className='suggestion-content'>
          <span className='suggestion-icon'>{suggestion.icon}</span>
          <span className='suggestion-text'>{suggestion.text}</span>
        </div>
        <div className='suggestion-actions'>
          <button 
            className='suggestion-btn accept'
            onClick={handleSuggestionClick}
            title='Accept suggestion'
          >
            ✓
          </button>
          <button 
            className='suggestion-btn reject'
            onClick={() => setSuggestion(null)}
            title='Dismiss'
          >
            <MdClose />
          </button>
        </div>
      </div>
    </div>
  )
}

export default SmartSuggestions
