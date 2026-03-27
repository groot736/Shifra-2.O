import React, { useContext } from 'react'
import { MdError, MdClose } from 'react-icons/md'
import { TiArrowSync } from 'react-icons/ti'
import { datacontext } from '../context/UserContext'
import './ErrorDisplay.css'

function ErrorDisplay() {
  const { error, setError, retryLastRequest } = useContext(datacontext)

  if (!error) return null

  return (
    <div className='error-container'>
      <div className='error-content'>
        <div className='error-header'>
          <MdError className='error-icon' />
          <h3>Oops! Kuch Galti Ho Gayi</h3>
        </div>
        
        <p className='error-message'>{error}</p>
        
        <div className='error-actions'>
          <button 
            onClick={retryLastRequest} 
            className='retry-btn'
            title='Retry'
          >
            <TiArrowSync /> Dobara Try Karo
          </button>
          
          <button 
            onClick={() => setError(null)} 
            className='dismiss-btn'
            title='Dismiss'
          >
            <MdClose /> Dismiss
          </button>
        </div>

        <p className='error-tip'>💡 Tip: Internet connection check karo aur dobara try karo</p>
      </div>
    </div>
  )
}

export default ErrorDisplay
