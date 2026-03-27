import React, { useContext, useState } from 'react'
import { MdChat, MdClose, MdDeleteOutline, MdFileCopy } from 'react-icons/md'
import { datacontext } from '../context/UserContext'
import Toast from './Toast'
import './ChatHistorySidebar.css'

function ChatHistorySidebar() {
  const { chatHistory, clearChatHistory } = useContext(datacontext)
  const [showSidebar, setShowSidebar] = useState(false)
  const [toast, setToast] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredChat = chatHistory.filter(chat =>
    chat.userPrompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.aiResponse.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleDeleteItem = (index) => {
    // Since we don't have individual delete in context, we'll implement full clear
    // This can be enhanced later with individual item deletion
  }

  const handleCopyResponse = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setToast({ message: 'Response copied! 📋', type: 'success' })
      setTimeout(() => setToast(null), 2000)
    }).catch(() => {
      setToast({ message: 'Failed to copy', type: 'error' })
      setTimeout(() => setToast(null), 2000)
    })
  }

  const handleCopyQuestion = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setToast({ message: 'Question copied! 📋', type: 'success' })
      setTimeout(() => setToast(null), 2000)
    }).catch(() => {
      setToast({ message: 'Failed to copy', type: 'error' })
      setTimeout(() => setToast(null), 2000)
    })
  }

  const handleClear = () => {
    if (window.confirm('Sab chat history clear ho jayega?')) {
      clearChatHistory()
      setShowSidebar(false)
    }
  }

  return (
    <>
      {/* Toggle Button */}
      <button
        className='chat-history-toggle'
        onClick={() => setShowSidebar(!showSidebar)}
        title={showSidebar ? 'Close chat' : 'Open chat history'}
      >
        <MdChat />
        <span className='chat-count'>{chatHistory.length}</span>
      </button>

      {/* Sidebar */}
      <div className={`chat-history-sidebar ${showSidebar ? 'open' : ''}`}>
        <div className='sidebar-header'>
          <h3>💬 Chat History</h3>
          <button
            className='close-sidebar-btn'
            onClick={() => setShowSidebar(false)}
          >
            <MdClose />
          </button>
        </div>

        <div className='search-box'>
          <input 
            type='text'
            placeholder='Search chats...'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className='search-input'
          />
        </div>

        <div className='sidebar-content'>
          {chatHistory.length === 0 ? (
            <div className='empty-message'>
              <p>📭 Koi chat nahi abhi</p>
              <small>Shifra se baat kar aur yahan dekhega</small>
            </div>
          ) : filteredChat.length === 0 ? (
            <div className='empty-message'>
              <p>🔍 Koi match nahi mila</p>
              <small>Different keywords try karo</small>
            </div>
          ) : (
            <div className='chat-list'>
              {filteredChat.map((chat, index) => (
                <div key={index} className='chat-item'>
                  <div className='chat-number'>{chatHistory.length - chatHistory.indexOf(chat)}</div>
                  <div className='chat-bubble'>
                    <div className='chat-question'>
                      <strong>You:</strong> {chat.userPrompt.substring(0, 40)}
                      {chat.userPrompt.length > 40 ? '...' : ''}
                    </div>
                    <div className='chat-answer'>
                      <strong>Shifra:</strong> {chat.aiResponse.substring(0, 40)}
                      {chat.aiResponse.length > 40 ? '...' : ''}
                    </div>
                    <small className='chat-time'>{chat.timestamp}</small>
                    <div className='copy-buttons'>
                      <button 
                        className='copy-btn'
                        onClick={() => handleCopyQuestion(chat.userPrompt)}
                        title='Copy question'
                      >
                        <MdFileCopy />
                      </button>
                      <button 
                        className='copy-btn'
                        onClick={() => handleCopyResponse(chat.aiResponse)}
                        title='Copy response'
                      >
                        <MdFileCopy />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {chatHistory.length > 0 && (
          <div className='sidebar-footer'>
            <button className='clear-all-btn' onClick={handleClear}>
              <MdDeleteOutline /> Clear All
            </button>
          </div>
        )}
      </div>

      {/* Overlay */}
      {showSidebar && (
        <div className='chat-sidebar-overlay' onClick={() => setShowSidebar(false)}></div>
      )}

      {/* Toast Notification */}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </>
  )
}

export default ChatHistorySidebar
