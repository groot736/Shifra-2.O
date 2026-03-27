import React, { useContext } from 'react'
import { datacontext } from '../context/UserContext'
import './LoadingIndicator.css'

function LoadingIndicator() {
  const { loading } = useContext(datacontext)

  if (!loading) return null

  return (
    <div className='loading-overlay'>
      <div className='loading-container'>
        <div className='spinner'></div>
        <div className='loading-text'>
          <p className='thinking'>Shifra Soch Rahi Hai</p>
          <div className='dots'>
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </div>
        </div>
        <div className='progress-bar'>
          <div className='progress-fill'></div>
        </div>
      </div>
    </div>
  )
}

export default LoadingIndicator
