import React, { useState, useContext } from 'react'
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from 'react-icons/md'
import { datacontext } from '../context/UserContext'
import './CommandList.css'

function CommandList() {
  const [isExpanded, setIsExpanded] = useState(false)
  const { takeCommand, speak, setSpeaking, setResponse, setPrompt } = useContext(datacontext)

  const commands = [
    {
      category: '🌐 Social Media',
      items: [
        { label: 'Open YouTube', command: 'open youtube' },
        { label: 'Open Google', command: 'open google' },
        { label: 'Open Hotstar', command: 'open hotstar' }
      ]
    },
    {
      category: '⏰ Information',
      items: [
        { label: 'What time is it', command: 'what time is it' },
        { label: 'Tell me the time', command: 'tell me the time' },
        { label: 'Time batao', command: 'time batao' }
      ]
    },
    {
      category: '🤖 AI Assistant',
      items: [
        { label: 'Ask me anything', command: 'ask me anything' },
        { label: 'Chat with me', command: 'chat with me' },
        { label: 'Tell me a joke', command: 'tell me a joke' }
      ]
    }
  ]

  const handleCommandClick = (command) => {
    setPrompt(command)
    takeCommand(command.toLowerCase())
    setIsExpanded(false)
  }

  return (
    <div className='command-list-container'>
      <button 
        className='command-toggle'
        onClick={() => setIsExpanded(!isExpanded)}
        title={isExpanded ? 'Hide commands' : 'Show available commands'}
      >
        <span>💡 Commands</span>
        {isExpanded ? <MdKeyboardArrowUp /> : <MdKeyboardArrowDown />}
      </button>

      {isExpanded && (
        <div className='command-list'>
          {commands.map((cmd, index) => (
            <div key={index} className='command-category'>
              <h4>{cmd.category}</h4>
              <ul>
                {cmd.items.map((item, idx) => (
                  <li 
                    key={idx}
                    className='command-item'
                    onClick={() => handleCommandClick(item.command)}
                    title={`Click to execute: ${item.command}`}
                  >
                    <span className='command-dot'>•</span>
                    <span className='command-text'>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CommandList
