# 🎤 Shifra v2.0 - Advanced AI Voice Assistant

A powerful React-based voice assistant powered by Google's Gemini AI. Talk to Shifra, get instant answers, execute commands, and manage your conversations.

## ✨ Features

### 🔊 Voice & Audio
- **Voice Input Recognition** - Speak and Shifra listens
- **Voice Output** - Get responses in your chosen voice
- **Multiple Languages** - English, Hindi, Hinglish support
- **Voice Selection** - Choose Male or Female voice
- **Speech Speed Control** - Adjust voice speed (0.5x - 2.0x)
- **Sound Effects** - Toggle notification sounds

### 💬 Chat Management
- **Chat History** - All conversations saved locally
- **Search Chats** - Find any previous conversation
- **Copy Responses** - One-click copy to clipboard
- **Export Chat** - Download chat as TXT file
- **Clear History** - Remove all conversations

### 🎮 Commands
- **Quick Commands** - Pre-built voice commands
- **Web Navigation** - Open YouTube, Google, Hotstar by voice
- **Time Query** - Ask the time
- **AI Assistant** - Ask anything and get AI-powered answers

### 🎨 UI/UX
- **Dark/Light Theme** - Toggle between themes
- **Responsive Design** - Works on desktop and mobile
- **Toast Notifications** - User feedback on actions
- **Settings Page** - All controls in one place
- **Keyboard Shortcuts** - Alt+K for help

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn
- Google API Key (free tier available)

### Installation

```bash
# 1. Navigate to project
cd "3.shifra2.o"

# 2. Install dependencies
npm install

# 3. Setup API Key
echo "VITE_GOOGLE_API_KEY=YOUR_API_KEY_HERE" > .env.local

# 4. Start development server
npm run dev
```

Visit: http://localhost:5173

### Getting Google API Key
1. Go to https://console.cloud.google.com/
2. Create a new project
3. Enable "Google Generative AI API"
4. Create an API Key in Credentials section
5. Copy and paste into `.env.local`

## 🎯 How to Use

### 1. Voice Input
- Click **"Click here"** button to start listening
- Speak clearly
- Shifra will respond with voice

### 2. Available Commands
- "Open YouTube" - Opens YouTube
- "Open Google" - Opens Google
- "Open Hotstar" - Opens Hotstar  
- "What time is it?" - Current time
- Any question - AI answers using Gemini

### 3. Settings Panel (⚙️)
Access all settings:
- **Theme**: Dark/Light mode
- **Language**: English/Hindi/Mix
- **Voice**: Female/Male
- **Speech Speed**: 0.5x - 2.0x
- **Sound Effects**: Enable/Disable
- **Export Chat**: Download as TXT
- **Clear History**: Remove all chats

### 4. Keyboard Shortcuts (⌨️)
- **Alt+K** - Toggle shortcuts help
- **Esc** - Close dialogs

## 📁 Project Structure

```
src/
├── App.jsx                    # Main component
├── gemini.js                  # AI API integration
├── context/
│   └── UserContext.jsx        # Global state
├── components/
│   ├── ControlPanel.jsx       # Theme/Language/Voice
│   ├── SettingsPage.jsx       # Settings modal
│   ├── ChatHistorySidebar.jsx # Chat history + search
│   ├── ResponseHistory.jsx    # Response timeline
│   ├── CommandList.jsx        # Voice commands
│   ├── KeyboardShortcuts.jsx  # Help panel
│   ├── Toast.jsx              # Notifications
│   └── [others].jsx           # Error, Loading, etc.
└── utils/
    └── soundEffects.js        # Audio utilities
```

## 🛠️ Tech Stack

- **React** 19.1.1
- **Vite** 7.1.2
- **Google Generative AI** (Gemini 2.5 Flash)
- **Web Speech API** (Voice I/O)
- **React Icons** 5.5.0
- **LocalStorage** (Data persistence)

## 💾 Data Storage

All user data stored locally (browser):
- Theme preference
- Language selection
- Voice settings
- Chat history
- Speech speed
- Sound toggle

**Nothing sent to external servers except API calls to Google Gemini**

## 🔒 Security

- API key in `.env.local` (never committed)
- All data stays in browser
- HTTPS for API calls
- No tracking or analytics

## 🐛 Troubleshooting

### "API key not configured"
```
Create .env.local with:
VITE_GOOGLE_API_KEY=your_actual_key
Then restart: npm run dev
```

### No voice input
- Allow microphone permissions
- Check volume settings
- Try refreshing page
- Check browser console for errors

### Slow responses
- Check internet connection
- API may be rate limited
- Try simpler queries

## 📱 Browser Compatibility

✅ Chrome/Edge 90+  
✅ Firefox 88+  
✅ Safari 14+  
✅ Mobile browsers with mic support  

## 📦 Build & Deploy

```bash
# Production build
npm run build

# Preview build locally
npm run preview

# Lint code
npm run lint
```

## 🎓 What You Can Do

1. **Ask Questions** - Get AI-powered answers
2. **Execute Commands** - Open websites by voice
3. **Chat History** - Review past conversations
4. **Export Data** - Download chat as text file
5. **Customize** - Change theme, language, voice

## 📺 Demo Features

Try saying:
- "Open YouTube"
- "What time is it"
- "Tell me a joke"
- "Explain quantum physics"
- "What's the weather" (with search enabled)

## 🔧 Customization

Extend Shifra by:
- Adding more voice commands
- Custom themes
- Additional AI features
- Plugin system

## 📄 License

Free to use for learning and development

---

**Version**: 2.0  
**Status**: ✅ Production Ready  
**Last Updated**: March 2026

**Made with ❤️ using React + Gemini AI**

Enjoy talking to Shifra! 🎤✨

