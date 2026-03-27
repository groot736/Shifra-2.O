import React, { useContext, useState } from 'react'
import { FiBarChart2 } from 'react-icons/fi'
import { MdClose } from 'react-icons/md'
import { datacontext } from '../context/UserContext'
import './ChatAnalytics.css'

function ChatAnalytics() {
  const { chatHistory } = useContext(datacontext)
  const [showAnalytics, setShowAnalytics] = useState(false)

  // Calculate analytics
  const totalChats = chatHistory.length
  const avgPromptLength = totalChats > 0 
    ? Math.round(chatHistory.reduce((sum, chat) => sum + chat.userPrompt.length, 0) / totalChats)
    : 0
  const avgResponseLength = totalChats > 0 
    ? Math.round(chatHistory.reduce((sum, chat) => sum + chat.aiResponse.length, 0) / totalChats)
    : 0

  // Get most common words
  const getTopWords = () => {
    const words = chatHistory
      .map(chat => chat.userPrompt.toLowerCase().split(' '))
      .flat()
      .filter(word => word.length > 3)
    
    const wordCount = {}
    words.forEach(word => {
      wordCount[word] = (wordCount[word] || 0) + 1
    })

    return Object.entries(wordCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([word]) => word)
  }

  const topWords = getTopWords()

  // Get chat timeline (last 7 interactions)
  const recentChats = chatHistory.slice(-7)

  // Mood analyzer (simple: length of response indicates engagement)
  const getMood = () => {
    if (totalChats === 0) return 'Ready to chat!'
    const avgLength = avgResponseLength
    if (avgLength > 200) return 'Very engaged! 🔥'
    if (avgLength > 100) return 'Good engagement 😊'
    if (avgLength > 50) return 'Active mood 😄'
    return 'Quick responses ⚡'
  }

  if (!showAnalytics) {
    return (
      <button 
        className='analytics-toggle-btn'
        onClick={() => setShowAnalytics(true)}
        title='View Chat Analytics'
      >
        <FiBarChart2 />
      </button>
    )
  }

  return (
    <div className='analytics-modal-overlay'>
      <div className='analytics-modal'>
        <div className='analytics-header'>
          <h2>📊 Chat Analytics</h2>
          <button 
            className='close-btn'
            onClick={() => setShowAnalytics(false)}
          >
            <MdClose />
          </button>
        </div>

        <div className='analytics-content'>
          {/* Stats Grid */}
          <div className='stats-grid'>
            <div className='stat-card'>
              <div className='stat-value'>{totalChats}</div>
              <div className='stat-label'>Total Chats</div>
              <div className='stat-icon'>💬</div>
            </div>

            <div className='stat-card'>
              <div className='stat-value'>{avgPromptLength}</div>
              <div className='stat-label'>Avg Question Length</div>
              <div className='stat-icon'>⌨️</div>
            </div>

            <div className='stat-card'>
              <div className='stat-value'>{avgResponseLength}</div>
              <div className='stat-label'>Avg Response Length</div>
              <div className='stat-icon'>📝</div>
            </div>

            <div className='stat-card'>
              <div className='stat-value'>{getMood()}</div>
              <div className='stat-label'>Current Mood</div>
              <div className='stat-icon'>😊</div>
            </div>
          </div>

          {/* Top Words */}
          {topWords.length > 0 && (
            <div className='analytics-section'>
              <h3>🌟 Your Favorite Topics</h3>
              <div className='word-tags'>
                {topWords.map((word, idx) => (
                  <span key={idx} className='word-tag'>
                    #{word}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Recent Activity */}
          {recentChats.length > 0 && (
            <div className='analytics-section'>
              <h3>🕐 Recent Activity</h3>
              <div className='recent-list'>
                {recentChats.reverse().map((chat, idx) => (
                  <div key={idx} className='recent-item'>
                    <span className='recent-time'>#{recentChats.length - idx}</span>
                    <div className='recent-text'>
                      <div className='recent-q'>Q: {chat.userPrompt.substring(0, 40)}...</div>
                      <div className='recent-a'>A: {chat.aiResponse.substring(0, 40)}...</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {totalChats === 0 && (
            <div className='empty-analytics'>
              <div className='empty-icon'>📊</div>
              <p>कोई chat history नहीं अभी</p>
              <small>Shifra से बात करो analytics track करने के लिए!</small>
            </div>
          )}
        </div>

        <div className='analytics-footer'>
          <small>Data locally stored • Auto-updated</small>
        </div>
      </div>
    </div>
  )
}

export default ChatAnalytics
