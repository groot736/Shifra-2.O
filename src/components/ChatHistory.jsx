import React, { useContext } from 'react'
import { datacontext } from '../context/UserContext'
import { MdClear } from 'react-icons/md'
import './ChatHistory.css'

function ChatHistory() {
  const { chatHistory, setChatHistory } = useContext(datacontext)

  const clearHistory = () => {
    if (window.confirm('Kya sach mein pura history clear karna hai?')) {
      setChatHistory([])
      localStorage.removeItem('shifra_chat_history')
    }
  }

  const deleteChat = (index) => {
    const updatedHistory = chatHistory.filter((_, i) => i !== index)
    setChatHistory(updatedHistory)
  }

  return (
    <div className='chat-history-container'>
      <div className='history-header'>
        <h3>Chat History</h3>
        {chatHistory.length > 0 && (
          <button onClick={clearHistory} className='clear-btn' title='Clear all'>
            <MdClear /> Clear
          </button>
        )}
      </div>

      <div className='history-list'>
        {chatHistory.length === 0 ? (
          <p className='no-history'>Koi chat nahi hai ابھی</p>
        ) : (
          chatHistory.map((chat, index) => (
            <div key={index} className='chat-item'>
              <div className='chat-content'>
                <div className='user-prompt'>
                  <strong>You:</strong> {chat.userPrompt.substring(0, 50)}...
                </div>
                <div className='ai-response'>
                  <strong>Shifra:</strong> {chat.aiResponse.substring(0, 50)}...
                </div>
                <small className='timestamp'>{chat.timestamp}</small>
              </div>
              <button
                onClick={() => deleteChat(index)}
                className='delete-btn'
                title='Delete'
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default ChatHistory
