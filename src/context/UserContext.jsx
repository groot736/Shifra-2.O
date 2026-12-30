import React, { createContext, useState, useEffect } from 'react'
import run from '../gemini';
export const datacontext=createContext()

function UserContext({children}) {
let [speaking,setSpeaking]=useState(false)
let [prompt,setPrompt]=useState("listening...")
let [response,setResponse]=useState(false)
let [chatHistory,setChatHistory]=useState([])
let [theme,setTheme]=useState('dark')
let [error,setError]=useState(null)
let [errorRetry,setErrorRetry]=useState(null)
let [loading,setLoading]=useState(false)
let [language,setLanguage]=useState('hi')  // 'hi' for Hindi, 'en' for English
let [voice,setVoice]=useState('female')  // 'male' or 'female'

// Load theme and chat history from localStorage on mount
useEffect(()=>{
  const savedTheme=localStorage.getItem('shifra_theme')
  if(savedTheme){
    setTheme(savedTheme)
    document.body.setAttribute('data-theme',savedTheme)
  }else{
    document.body.setAttribute('data-theme','dark')
  }
  
  const savedLanguage=localStorage.getItem('shifra_language')
  if(savedLanguage){
    setLanguage(savedLanguage)
  }
  
  const savedVoice=localStorage.getItem('shifra_voice')
  if(savedVoice){
    setVoice(savedVoice)
  }
  
  const savedHistory=localStorage.getItem('shifra_chat_history')
  if(savedHistory){
    try{
      setChatHistory(JSON.parse(savedHistory))
    }catch(e){
      console.log("Error loading chat history",e)
    }
  }
},[])

// Save theme to localStorage whenever it changes
useEffect(()=>{
  localStorage.setItem('shifra_theme',theme)
  document.body.setAttribute('data-theme',theme)
},[theme])

// Save language to localStorage whenever it changes
useEffect(()=>{
  localStorage.setItem('shifra_language',language)
},[language])

// Save voice to localStorage whenever it changes
useEffect(()=>{
  localStorage.setItem('shifra_voice',voice)
},[voice])

// Save chat history to localStorage whenever it changes
useEffect(()=>{
  localStorage.setItem('shifra_chat_history',JSON.stringify(chatHistory))
},[chatHistory])

function toggleTheme(){
  setTheme(prevTheme => prevTheme === 'dark' ? 'light' : 'dark')
}

function changeLanguage(lang){
  setLanguage(lang)
}

function changeVoice(voiceType){
  setVoice(voiceType)
}

function stopListening(){
  try{
    recognition.stop()
    window.speechSynthesis.cancel()
    setSpeaking(false)
    setResponse(false)
    setPrompt("listening...")
    setError(null)
  }catch(e){
    console.log("Error stopping recognition",e)
  }
}

function retryLastRequest(){
  if(errorRetry){
    setError(null)
    aiResponse(errorRetry)
  }
}

function clearChatHistory(){
  setChatHistory([])
  localStorage.removeItem('shifra_chat_history')
}

function speak(text){
  // Cancel any ongoing speech BEFORE starting new one
  window.speechSynthesis.cancel()
  
  let text_speak=new SpeechSynthesisUtterance(text)
  text_speak.volume=1;
  
  // Get speech rate from localStorage
  const savedRate = localStorage.getItem('shifra_speech_rate') || '1.0'
  text_speak.rate=parseFloat(savedRate);
  
  // Set voice pitch based on gender selection
  if(voice === 'male'){
    text_speak.pitch=0.8  // Deeper voice
  }else if(voice === 'female'){
    text_speak.pitch=1.3  // Higher voice
  }
  
  // Set language based on user preference
  if(language === 'en'){
    text_speak.lang="en-US"
  }else if(language === 'hi'){
    text_speak.lang="hi-IN"
  }else if(language === 'mix'){
    text_speak.lang="hi-IN"  // Default to Hindi for mix, but text will be processed differently
  }
  
  // Add event listeners to properly stop speaking state
  text_speak.onend = () => {
    setSpeaking(false)
  }
  
  text_speak.onerror = (error) => {
    console.log('Speech error:', error)
    setSpeaking(false)
  }
  
  window.speechSynthesis.speak(text_speak)
}
async function aiResponse(prompt){
  try{
    setError(null)
    setLoading(true)
    let text=await run(prompt)
    let newText=text.split("**")&&text.split("*")&&text.replace("google","Subhadeep Mondal")&&text.replace("Google","Subhadeep Mondal")
    setPrompt(newText)
    speak(newText)
    
    // Save to chat history
    const conversation={
      userPrompt:prompt,
      aiResponse:newText,
      timestamp:new Date().toLocaleString()
    }
    setChatHistory([...chatHistory,conversation])
    
 setResponse(true)
 setLoading(false)
 setTimeout(()=>{
 setSpeaking(false)
 },5000)
  }catch(err){
    console.error('Error in aiResponse:', err)
    const errorMsg=err.message || 'Kuch error aa gaya, please try again'
    setError(errorMsg)
    setPrompt(errorMsg)
    speak('Kuch galti ho gayi. Please dobara try karo.')
    setErrorRetry(prompt)
    setLoading(false)
    
    setResponse(true)
    setTimeout(()=>{
    setSpeaking(false)
    },5000)
  }
}
let speechRecognition=window.SpeechRecognition || window.webkitSpeechRecognition
let recognition=speechRecognition ? new speechRecognition() : {start(){},stop(){}}
recognition.supported=Boolean(speechRecognition)
recognition.onerror=()=>{setSpeaking(false);setPrompt("Try text commands instead.")}
recognition.lang = language === 'en' ? 'en-US' : 'hi-IN'
recognition.onresult=(e)=>{
    let currentIndex=e.resultIndex 
    let transcript=e.results[currentIndex][0].transcript 
   setPrompt(transcript)
   takeCommand(transcript.toLowerCase())
}

function takeCommand(command){
    if(command.includes("open") && command.includes("youtube")){
        window.open("https://www.youtube.com/","_blank")
        speak("opening Youtube")
        setResponse(true)
        setPrompt("opening Youtube...")
        setTimeout(()=>{
setSpeaking(false)
},5000)
    }else if(command.includes("open") && command.includes("google")){
        window.open("https://www.google.com/","_blank")
        speak("opening Google")
        setResponse(true)
        setPrompt("opening Google...")
        setTimeout(()=>{
setSpeaking(false)
},5000)
    }else if(command.includes("open") && command.includes("hotstar")){
        window.open("https://www.hotstar.com/in/home","_blank")
        speak("opening Hotstar")
        setResponse(true)
        setPrompt("opening Hotstar...")
        setTimeout(()=>{
setSpeaking(false)
},5000)
}else if(command.includes("time")){
    let time=new Date().toLocaleString(undefined,
        {hour:"numeric",minute:"numeric"})
        speak(time)
        setResponse(true)
        setPrompt(time)
        setTimeout(()=>{
setSpeaking(false)
},5000)
}else if(command.includes("date")){
    const date=new Date().toLocaleDateString()
        speak(date)
        setResponse(true)
        setPrompt(date)
        setTimeout(()=>{
setSpeaking(false)
},5000)
    }
    else{
        aiResponse(command)
    }
}

    let value={
        recognition,
        speaking,
        setSpeaking,
        prompt,
        setPrompt,
        response,
        setResponse,
        chatHistory,
        setChatHistory,
        stopListening,
        theme,
        toggleTheme,
        error,
        setError,
        errorRetry,
        retryLastRequest,
        loading,
        setLoading,
        language,
        changeLanguage,
        voice,
        changeVoice,
        takeCommand,
        aiResponse,
        speak,
        clearChatHistory
    }


    return(
    <div>
        <datacontext.Provider value={value}>
{children}
</datacontext.Provider>
        </div>
    )
}

export default UserContext
