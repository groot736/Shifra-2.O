import React, { useContext } from 'react'
import { MdDarkMode, MdLightMode } from 'react-icons/md'
import { datacontext } from '../context/UserContext'
import './ThemeToggle.css'

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(datacontext)

  return (
    <button className='theme-toggle-btn' onClick={toggleTheme} title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}>
      {theme === 'dark' ? (
        <MdLightMode />
      ) : (
        <MdDarkMode />
      )}
    </button>
  )
}

export default ThemeToggle
