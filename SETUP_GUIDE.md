# 🚀 Shifra Setup & Configuration Guide

Complete guide to setup and use Shifra AI Voice Assistant.

## ⚡ Quick Setup (5 minutes)

### Step 1: Get API Key
1. Open https://console.cloud.google.com/
2. Click "Create Project"
3. Name it "Shifra" (any name)
4. Wait for project creation
5. Search "Generative AI" in search bar
6. Click "Google Generative AI"
7. Click "ENABLE"
8. Go to "Credentials" (left menu)
9. Click "Create Credentials" → "API Key"
10. Copy the key (it starts with "AIzaSy...")

### Step 2: Configure Project
1. Open project folder in terminal
2. Create `.env.local` file in root:
   ```bash
   echo "VITE_GOOGLE_API_KEY=YOUR_KEY_HERE" > .env.local
   ```
3. Replace `YOUR_KEY_HERE` with actual key

### Step 3: Install & Run
```bash
npm install
npm run dev
```

4. Open http://localhost:5173 in browser

**That's it! Shifra is ready!** 🎉

---

## 📋 Complete Setup Checklist

- [ ] Node.js 16+ installed (`node --version`)
- [ ] Google account created
- [ ] API key generated from Google Cloud
- [ ] `.env.local` file created with API key
- [ ] `npm install` completed
- [ ] `npm run dev` running on localhost:5173
- [ ] Microphone permissions allowed in browser
- [ ] Can see Shifra avatar on page

---

## 🎤 First Use

1. **Click the button** "Click here" in center
2. **Allow microphone** when browser asks
3. **Speak a command**, e.g., "Open YouTube"
4. **Shifra responds** with voice

Try these:
- "What time is it"
- "Tell me a joke"
- "Open Google"
- "Ask me anything"

---

## ⚙️ Settings Explained

### 🌙 Theme
- **Dark Mode** - Easy on eyes, looks cool
- **Light Mode** - Better in bright environments
- Changes persist automatically

### 🗣️ Language
- **EN (English)** - English input & output
- **HI (Hindi)** - Hindi input & output  
- **MIX** - Hinglish conversation

### 🔊 Voice
- **♀️ Female** - Higher pitched voice
- **♂️ Male** - Lower pitched voice

### 🎚️ Speech Speed
- Slider from 0.5x (slow) to 2.0x (fast)
- Useful if you talk fast or slow
- Affects AI response voice speed

### 🔔 Sound Effects
- Toggle notification sounds on/off
- Click sounds when using buttons
- Success sounds on actions

### 💾 Export Chat
- Downloads chat history as `.txt` file
- Opens in any text editor
- Includes timestamps
- Great for documentation

### 🗑️ Clear History
- Removes all conversations
- Ask for confirmation
- Clears localStorage data

---

## 💬 Chat History Features

### Search (🔍)
- Type to filter conversations
- Searches both questions & answers
- Real-time results

### Copy (📋)
- Copy question: Click copy button on Q
- Copy answer: Click copy button on A
- Toast notification confirms

### View Details
- Click any chat item to expand
- See full conversation
- Check timestamp

### Export
- Settings → Data → Export
- Save as file on computer
- Share with others

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| **Alt+K** | Toggle keyboard shortcuts help |
| **Esc** | Close dialogs/sidebars |
| **Space** | Voice listening (optional) |

---

## 🔧 Troubleshooting

### ❌ "API key is not configured"

**Solution:**
1. Check `.env.local` exists in project root
2. Check key format: `VITE_GOOGLE_API_KEY=AIzaSy...`
3. Restart dev server: Press Ctrl+C, then `npm run dev`

### ❌ No voice input (microphone not working)

**Solution:**
1. Check browser permissions (look for mic icon in address bar)
2. Allow microphone access
3. Check system volume is not muted
4. Try Firefox instead of Chrome
5. Check no other app using microphone

### ❌ Shifra not responding

**Solution:**
1. Check internet connection
2. Check API key is valid
3. Open browser console (F12) for errors
4. Reload page (Ctrl+R)
5. Check if API has rate limits

### ❌ Chat history empty

**Solution:**
1. Open DevTools (F12)
2. Go to Application → LocalStorage
3. Check `shifra_chat_history` exists
4. Not cleared by accident

### ❌ Voice sounds weird/robotic

**Solution:**
1. Try different voice (Settings → Voice)
2. Adjust speech speed (Settings → Speech Speed)
3. Try different language
4. Refresh and try again

### ❌ Dark theme not saving

**Solution:**
1. Check if localStorage is enabled
2. DevTools → Application → Check storage
3. Try clearing all site data and refresh
4. Try different browser

---

## 🎯 Advanced Usage

### Custom Voice Commands

To add new commands, edit `src/context/UserContext.jsx`:

Find `takeCommand` function and add:
```javascript
else if(command.includes("your command")) {
  // Your action here
  speak("Response")
}
```

### Changing Colors/Theme

Edit CSS files in `src/components/`:
- Change gradient colors in `.css` files
- Update color variables
- Apply to all components

### Adding AI Features

Edit `src/gemini.js`:
- Modify model settings
- Change temperature
- Add system prompts
- Adjust API parameters

---

## 📊 Browser Storage Limits

LocalStorage stores:
- Chat history (max ~5-10MB)
- Settings (very small)
- No external data sent

**Tip:** Export chat before storage is full

---

## 🔐 Privacy & Security

✅ **Privacy:**
- All data stored locally
- Nothing sent except to Google API
- Conversations not logged

✅ **Security:**
- API key in `.env.local` (not in code)
- HTTPS for API calls
- No authentication needed (your machine)

⚠️ **Important:**
- Never commit `.env.local` to git
- Keep API key secret
- Using free tier? Monitor usage

---

## 📱 Mobile Setup

Shifra works on mobile:
1. Follow same setup steps
2. Access at: http://YOUR_LOCAL_IP:5173
3. Grant microphone permission
4. Tap to listen

**Note:** Mobile Web Speech API support varies

---

## 🚀 Production Deployment

### Build
```bash
npm run build
```

Creates optimized build in `dist/` folder

### Deploy
1. Upload `dist/` folder to web server
2. Set environment variables on server
3. Point domain to server

**Popular options:**
- Vercel (easiest)
- Netlify
- GitHub Pages
- Your own server

---

## 📚 Learning Resources

- [Google Generative AI Docs](https://ai.google.dev/)
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [React Hooks](https://react.dev/reference/react)
- [Vite Guide](https://vitejs.dev/)

---

## ❓ FAQ

**Q: Can I use on mobile?**  
A: Yes, but Web Speech API support varies by browser

**Q: Is it free?**  
A: Yes, Google gives free API credits. Check usage limits

**Q: Can I modify code?**  
A: Yes! It's fully open for customization

**Q: How do I share?**  
A: Deploy to web, or Github repo

**Q: What if I lose internet?**  
A: Chat history stays, but AI responses won't work

**Q: Can I use different AI model?**  
A: Yes, change in `gemini.js` - supports GPT, Claude, etc.

---

## 🎓 What's Next?

1. ✅ Setup complete
2. 🎤 Try voice commands
3. ⚙️ Explore settings
4. 📚 Check chat history
5. 🔧 Customize colors/features
6. 🚀 Deploy to web
7. 🎉 Share with friends!

---

## 📞 Need Help?

- Check this guide again
- Read README.md
- Check browser console (F12) for errors
- Google the error message
- Check API key is correct

---

**Good luck! Shifra awaits you! 🎤✨**
