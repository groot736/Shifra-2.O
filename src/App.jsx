import React, { useContext } from 'react'
import "./App.css"
import va from "./assets/ai.png"
import { CiMicrophoneOn } from "react-icons/ci";
import { MdOutlineStop } from "react-icons/md";
import { datacontext } from './context/UserContext';
import speakimg from "./assets/speak.gif"
import aigif from "./assets/aiVoice.gif"
import ControlPanel from './components/ControlPanel'
import ErrorDisplay from './components/ErrorDisplay'
import LoadingIndicator from './components/LoadingIndicator'
import CommandList from './components/CommandList'
import ResponseHistory from './components/ResponseHistory'
import ChatHistorySidebar from './components/ChatHistorySidebar'
import SettingsPage from './components/SettingsPage'
import KeyboardShortcuts from './components/KeyboardShortcuts'
import QuickActions from './components/QuickActions'
import SmartSuggestions from './components/SmartSuggestions'
import ChatAnalytics from './components/ChatAnalytics'
import MotivationalQuotes from './components/MotivationalQuotes'
import ScheduledDarkMode from './components/ScheduledDarkMode'
function App() {
  let {recognition,speaking,setSpeaking,prompt,response,setPrompt,setResponse,stopListening}=useContext(datacontext)
 
  
  return (
    <div className='main'>
      {/* Control Panels */}
      <ControlPanel />
      <SettingsPage />
      <KeyboardShortcuts />
      <ResponseHistory />
      <ChatHistorySidebar />
      <CommandList />
      
      {/* Premium Features */}
      <QuickActions />
      <SmartSuggestions />
      <ChatAnalytics />
      <MotivationalQuotes />
      <ScheduledDarkMode />
      
      {/* Error & Loading */}
      <ErrorDisplay />
      <LoadingIndicator />
      
      {/* Main Content */}
      <img src={va} alt="" id="shifra"/>
      <span>How can I help?</span>
   {!speaking? 
    <button onClick={()=>{
      setPrompt("listening...")
      setSpeaking(true)
      setResponse(false)
     try { recognition.start() } catch { setSpeaking(false) }
    }} className='start-btn' disabled={!recognition.supported}>Start listening <CiMicrophoneOn /></button>
   :
   <div className='response'>
    {!response?
    <img src={speakimg} alt="" id="speak"/>
    :
    <img src={aigif} alt="" id="aigif"/>}
<p>{prompt}</p>
<button onClick={stopListening} className='stop-btn'><MdOutlineStop /> Stop</button>
    </div>
 
   }
      <a href="/studio/index.html" className="text-mode">Use text commands and notes ↗</a>
    </div>
  )
}

export default App
