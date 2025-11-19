import React from 'react'
import { useEffect } from 'react'
import { ThemeProvider } from './contexs/Theme'
import useTheme from './contexs/Theme'
import './App.css'
import ThemeBtn from './component/Themebtn'
import Card from './component/Card'

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

function AppContent() {
  const { themeMode } = useTheme();
  
  //actual change theme
  useEffect(() => {
   document.querySelector('html').classList.remove('dark')
   document.querySelector('html').classList.remove('light')
   document.querySelector('html').classList.add(themeMode)
  }, [themeMode])
  
  return (
    <div className="flex flex-wrap min-h-screen items-center">
      <div className="w-full">
        <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
          <ThemeBtn/>
        </div>

        <div className="w-full max-w-sm mx-auto">
          <Card/>
        </div>
      </div>
    </div>
  )
}

export default App
