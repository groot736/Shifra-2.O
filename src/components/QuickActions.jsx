import React, { useContext, useState } from 'react'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { BsLightningFill } from 'react-icons/bs'
import { datacontext } from '../context/UserContext'
import './QuickActions.css'

function QuickActions() {
  const { aiResponse, speak, takeCommand } = useContext(datacontext)
  const [isOpen, setIsOpen] = useState(false)

  const quickActions = [
    { icon: '⏰', label: 'What time is it?', action: () => takeCommand('time') },
    { icon: '😂', label: 'Tell me a joke', action: () => aiResponse('Tell me a funny joke') },
    { icon: '📰', label: 'News Brief', action: () => aiResponse('Give me latest news in one line') },
    { icon: '💪', label: 'Motivation', action: () => aiResponse('Give me a motivational quote') },
    { icon: '🎵', label: 'Poem', action: () => aiResponse('Recite a short beautiful poem') },
    { icon: '🎓', label: 'Learn Something', action: () => aiResponse('Teach me something interesting') },
  ]

  const handleAction = (action) => {
    action()
    setIsOpen(false)
  }

  return (
    <div className='quick-actions-container'>
      <button 
        className='quick-actions-btn'
        onClick={() => setIsOpen(!isOpen)}
        title='Quick Actions'
      >
        <BsLightningFill />
        {isOpen ? <FiChevronUp /> : <FiChevronDown />}
      </button>

      {isOpen && (
        <div className='quick-actions-panel'>
          <h3>⚡ Quick Actions</h3>
          <div className='actions-grid'>
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                className='action-item'
                onClick={() => handleAction(action.action)}
                title={action.label}
              >
                <span className='action-icon'>{action.icon}</span>
                <span className='action-label'>{action.label}</span>
              </button>
            ))}
          </div>
          <small className='action-hint'>Click karo ya voice command do</small>
        </div>
      )}
    </div>
  )
}

export default QuickActions
