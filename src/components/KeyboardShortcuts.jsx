import React, { useState, useEffect } from 'react'
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from 'react-icons/md'
import './KeyboardShortcuts.css'

function KeyboardShortcuts() {
  const [showShortcuts, setShowShortcuts] = useState(false)

  useEffect(() => {
    const handleKeyPress = (e) => {
      // Alt+K to toggle keyboard shortcuts
      if (e.altKey && e.key === 'k') {
        e.preventDefault()
        setShowShortcuts(!showShortcuts)
      }
      // Esc to close shortcuts
      if (e.key === 'Escape' && showShortcuts) {
        setShowShortcuts(false)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [showShortcuts])

  const shortcuts = [
    { key: 'Alt + K', action: 'Toggle keyboard shortcuts' },
    { key: 'Space (Hold)', action: 'Listen to voice input' },
    { key: 'S + P', action: 'Stop listening' },
    { key: 'Esc', action: 'Close dialogs/sidebars' },
  ]

  return (
    <>
      <button
        className='shortcuts-toggle'
        onClick={() => setShowShortcuts(!showShortcuts)}
        title='Keyboard Shortcuts (Alt+K)'
      >
        ⌨️
      </button>

      {showShortcuts && (
        <div className='shortcuts-panel'>
          <div className='shortcuts-header'>
            <h4>⌨️ Keyboard Shortcuts</h4>
            <button 
              className='shortcuts-close'
              onClick={() => setShowShortcuts(false)}
            >
              {showShortcuts ? <MdKeyboardArrowUp /> : <MdKeyboardArrowDown />}
            </button>
          </div>
          <div className='shortcuts-list'>
            {shortcuts.map((shortcut, idx) => (
              <div key={idx} className='shortcut-item'>
                <kbd className='shortcut-key'>{shortcut.key}</kbd>
                <span className='shortcut-action'>{shortcut.action}</span>
              </div>
            ))}
          </div>
          <div className='shortcuts-footer'>
            <small>Press <kbd>Esc</kbd> to close</small>
          </div>
        </div>
      )}
    </>
  )
}

export default KeyboardShortcuts
