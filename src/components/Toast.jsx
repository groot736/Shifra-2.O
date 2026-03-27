import React, { useState, useEffect } from 'react'
import { MdClose, MdCheckCircle } from 'react-icons/md'
import './Toast.css'

function Toast({ message, type = 'success', duration = 2000 }) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, duration)
    return () => clearTimeout(timer)
  }, [duration])

  if (!isVisible) return null

  return (
    <div className={`toast toast-${type}`}>
      <div className='toast-content'>
        <MdCheckCircle className='toast-icon' />
        <span>{message}</span>
      </div>
      <button 
        className='toast-close'
        onClick={() => setIsVisible(false)}
      >
        <MdClose />
      </button>
    </div>
  )
}

export default Toast
