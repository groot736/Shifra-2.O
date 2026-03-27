import React, { useState, useContext } from 'react'
import { IoStar } from 'react-icons/io5'
import { MdShare } from 'react-icons/md'
import { datacontext } from '../context/UserContext'
import './MotivationalQuotes.css'

function MotivationalQuotes() {
  const { speak } = useContext(datacontext)
  const [currentQuote, setCurrentQuote] = useState(null)
  const [showQuotes, setShowQuotes] = useState(false)
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('shifra_favorite_quotes')
    return saved ? JSON.parse(saved) : []
  })

  const quotes = [
    // English Quotes
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", lang: "en" },
    { text: "Success is not final, failure is not fatal.", author: "Winston Churchill", lang: "en" },
    { text: "You have within you right now, everything you need to deal with whatever the world throws at you.", author: "Brian Tracy", lang: "en" },
    { text: "The best version of yourself is just a disciplined version of yourself.", author: "Steve Trevino", lang: "en" },
    { text: "Dream big and dare to fail.", author: "Norman Vaughan", lang: "en" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", lang: "en" },
    { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson", lang: "en" },
    { text: "Your limitation—it's only your imagination.", author: "Unknown", lang: "en" },
    
    // Hindi Quotes
    { text: "मंजिल उन्हीं को मिलती है, जिनके सपनों में जान होती है। पंखों से कुछ नहीं होता, हौसलों से उड़ान होती है।", author: "फैज़ अहमद फैज़", lang: "hi" },
    { text: "हर सुबह नई उम्मीद लेकर आती है। हर रात सीख लेकर जाती है।", author: "Unknown", lang: "hi" },
    { text: "जीवन एक मजेदार सफर है। इसे हर कदम पर जीते हुए चलो।", author: "Unknown", lang: "hi" },
    { text: "अगर आप असफल हो गए हो तो यह सफल होने का शुरुआत है।", author: "Unknown", lang: "hi" },
    { text: "मेहनत कभी बेकार नहीं जाती। समय सब कुछ बदल सकता है।", author: "Unknown", lang: "hi" },
    { text: "जो सोते हैं वो खोते हैं, जो जागते हैं वो पाते हैं।", author: "Unknown", lang: "hi" },
    { text: "आपका आत्मविश्वास ही आपकी सबसे बड़ी ताकत है।", author: "Unknown", lang: "hi" },
    { text: "हर दिन एक नई शुरुआत है। अतीत को भूल कर आगे बढ़ो।", author: "Unknown", lang: "hi" },
    
    // Motivational
    { text: "Believe in yourself. You are braver than you believe, stronger than you seem, and smarter than you think.", author: "A.A. Milne", lang: "en" },
    { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins", lang: "en" },
    { text: "Your education is a dress rehearsal for a life that is yours to lead.", author: "Nora Ephron", lang: "en" },
  ]

  const getRandomQuote = () => {
    const random = quotes[Math.floor(Math.random() * quotes.length)]
    setCurrentQuote(random)
  }

  const handleSpeakQuote = () => {
    if (currentQuote) {
      speak(currentQuote.text + ". By " + currentQuote.author)
    }
  }

  const toggleFavorite = (quote) => {
    const isFavorited = favorites.some(fav => fav.text === quote.text)
    let newFavorites
    if (isFavorited) {
      newFavorites = favorites.filter(fav => fav.text !== quote.text)
    } else {
      newFavorites = [...favorites, quote]
    }
    setFavorites(newFavorites)
    localStorage.setItem('shifra_favorite_quotes', JSON.stringify(newFavorites))
  }

  const isFavorited = currentQuote && favorites.some(fav => fav.text === currentQuote.text)

  const handleShare = () => {
    if (currentQuote) {
      const text = `"${currentQuote.text}" - ${currentQuote.author}`
      if (navigator.share) {
        navigator.share({ title: 'Quote', text: text })
      } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(text)
        alert('Quote copied to clipboard!')
      }
    }
  }

  return (
    <>
      <button 
        className='quotes-toggle-btn'
        onClick={() => {
          setShowQuotes(!showQuotes)
          if (!currentQuote && !showQuotes) {
            getRandomQuote()
          }
        }}
        title='Motivational Quotes'
      >
        <IoStar /> ✨
      </button>

      {showQuotes && (
        <div className='quotes-panel'>
          <div className='quotes-header'>
            <h3>✨ Motivational Quotes</h3>
            <button 
              className='close-btn'
              onClick={() => setShowQuotes(false)}
            >
              ✕
            </button>
          </div>

          <div className='quotes-content'>
            {currentQuote ? (
              <>
                <div className='quote-display'>
                  <div className='quote-icon'>💭</div>
                  <p className='quote-text'>"{currentQuote.text}"</p>
                  <p className='quote-author'>— {currentQuote.author}</p>
                </div>

                <div className='quote-actions'>
                  <button 
                    className='action-btn speak'
                    onClick={handleSpeakQuote}
                    title='Speak this quote'
                  >
                    🔊 Speak
                  </button>
                  <button 
                    className={`action-btn favorite ${isFavorited ? 'active' : ''}`}
                    onClick={() => toggleFavorite(currentQuote)}
                    title='Add to favorites'
                  >
                    ❤️ {isFavorited ? 'Saved' : 'Save'}
                  </button>
                  <button 
                    className='action-btn share'
                    onClick={handleShare}
                    title='Share quote'
                  >
                    <MdShare /> Share
                  </button>
                </div>

                <button 
                  className='btn-next'
                  onClick={getRandomQuote}
                >
                  Get Another Quote
                </button>
              </>
            ) : (
              <div className='no-quote'>
                <p>Press button below to get a motivational quote!</p>
                <button 
                  className='btn-start'
                  onClick={getRandomQuote}
                >
                  Start ✨
                </button>
              </div>
            )}

            {/* Favorites List */}
            {favorites.length > 0 && (
              <div className='favorites-section'>
                <h4>❤️ Your Favorites ({favorites.length})</h4>
                <div className='favorites-list'>
                  {favorites.map((quote, idx) => (
                    <div key={idx} className='fav-item'>
                      <p className='fav-text'>"{quote.text}"</p>
                      <p className='fav-author'>— {quote.author}</p>
                      <button 
                        className='remove-fav'
                        onClick={() => toggleFavorite(quote)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default MotivationalQuotes
