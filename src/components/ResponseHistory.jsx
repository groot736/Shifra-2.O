import React, { useContext, useState } from 'react'
import { MdHistory, MdClose } from 'react-icons/md'
import { datacontext } from '../context/UserContext'
import './ResponseHistory.css'

function ResponseHistory() {
  const { chatHistory } = useContext(datacontext)
  const [isOpen, setIsOpen] = useState(false)

  const toggleSidebar = () => {
    setIsOpen(!isOpen)
  }

  return (
    <>
      {/* Toggle Button */}
      <button 
        className='history-toggle-btn'
        onClick={toggleSidebar}
        title={isOpen ? 'Close history' : 'Open history'}
      >
        <MdHistory />
        <span className='history-count'>{chatHistory.length}</span>
      </button>

      {/* Sidebar */}
      <div className={`response-history-sidebar ${isOpen ? 'open' : ''}`}>
        <div className='history-header'>
          <h3>📜 Response History</h3>
          <button 
            className='close-btn'
            onClick={toggleSidebar}
          >
            <MdClose />
          </button>
        </div>

        <div className='history-content'>
          {chatHistory.length === 0 ? (
            <div className='empty-state'>
              <p>📭 Koi response nahi abhi</p>
              <small>Shifra se pooch ke responses dekho</small>
            </div>
          ) : (
            <div className='history-list'>
              {chatHistory.map((chat, index) => (
                <div key={index} className='history-item'>
                  <div className='item-number'>{chatHistory.length - index}</div>
                  <div className='item-content'>
                    <div className='user-question'>
                      <strong>Q:</strong> {chat.userPrompt.substring(0, 50)}
                      {chat.userPrompt.length > 50 ? '...' : ''}
                    </div>
                    <div className='ai-answer'>
                      <strong>A:</strong> {chat.aiResponse.substring(0, 50)}
                      {chat.aiResponse.length > 50 ? '...' : ''}
                    </div>
                    <small className='item-time'>{chat.timestamp}</small>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div className='history-overlay' onClick={toggleSidebar}></div>
      )}
    </>
  )
}

export default ResponseHistory
