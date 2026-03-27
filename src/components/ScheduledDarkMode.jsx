import React, { useContext, useState, useEffect } from 'react'
import { datacontext } from '../context/UserContext'

function ScheduledDarkMode() {
  const { theme, toggleTheme } = useContext(datacontext)
  const [schedule, setSchedule] = useState(() => {
    const saved = localStorage.getItem('shifra_dark_mode_schedule')
    return saved ? JSON.parse(saved) : {
      enabled: false,
      darkStartTime: '20:00', // 8 PM
      darkEndTime: '07:00',   // 7 AM
    }
  })

  useEffect(() => {
    if (!schedule.enabled) return

    const checkAndApplySchedule = () => {
      const now = new Date()
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
      
      const [darkStart] = schedule.darkStartTime.split(':')
      const [darkEnd] = schedule.darkEndTime.split(':')
      const [currentHour] = currentTime.split(':')
      
      const currentHourNum = parseInt(currentHour)
      const darkStartNum = parseInt(darkStart)
      const darkEndNum = parseInt(darkEnd)

      let shouldBeDark = false
      if (darkStartNum > darkEndNum) {
        // Schedule spans midnight (e.g., 20:00 to 07:00)
        shouldBeDark = currentHourNum >= darkStartNum || currentHourNum < darkEndNum
      } else {
        // Schedule doesn't span midnight
        shouldBeDark = currentHourNum >= darkStartNum && currentHourNum < darkEndNum
      }

      const isDarkMode = theme === 'dark'
      
      if (shouldBeDark && !isDarkMode) {
        toggleTheme() // Switch to dark
      } else if (!shouldBeDark && isDarkMode) {
        toggleTheme() // Switch to light
      }
    }

    checkAndApplySchedule()
    const interval = setInterval(checkAndApplySchedule, 60000) // Check every minute

    return () => clearInterval(interval)
  }, [schedule, theme, toggleTheme])

  const handleScheduleChange = () => {
    const newSchedule = { ...schedule, enabled: !schedule.enabled }
    setSchedule(newSchedule)
    localStorage.setItem('shifra_dark_mode_schedule', JSON.stringify(newSchedule))
  }

  const handleTimeChange = (field, value) => {
    const newSchedule = { ...schedule, [field]: value }
    setSchedule(newSchedule)
    localStorage.setItem('shifra_dark_mode_schedule', JSON.stringify(newSchedule))
  }

  return (
    // This component runs in background - no visible UI
    // It automatically manages theme based on schedule
    null
  )
}

export default ScheduledDarkMode
