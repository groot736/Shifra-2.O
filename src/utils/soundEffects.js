// Simple sound effects using Web Audio API
export const playSound = (type) => {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    let frequency = 440
    let duration = 0.1

    switch(type) {
      case 'click':
        frequency = 800
        duration = 0.05
        break
      case 'success':
        frequency = 1000
        duration = 0.2
        break
      case 'error':
        frequency = 400
        duration = 0.3
        break
      case 'notify':
        frequency = 600
        duration = 0.15
        break
      default:
        frequency = 500
    }

    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.value = frequency
    oscillator.type = 'sine'

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)

    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + duration)
  } catch (err) {
    console.log('Sound effects not available:', err)
  }
}
