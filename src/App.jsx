import React, { useState } from 'react'
import CreateNotes from './Components/CreateNotes'

const App = () => {

  const [theme, settheme] = useState(() => {
    const save = localStorage.getItem("theme")
    return save ? save : "light"
  })

  const toggleTheme = () => {
    const newtheme = theme === "light" ? "dark" : "light"
    settheme(newtheme)
    localStorage.setItem("theme",newtheme)
  }

  return (
    <div className={`h-screen selection:bg-white selection:text-black w-full ${theme === "light" ? "bg-white text-black " :  "bg-black text-white "}`}>
      <button 
        onClick={toggleTheme}
        className='absolute top-5 right-5 px-5 py-2 rounded-xl font-bold bg-gray-300'
      >
        Change Theme
      </button>
      <CreateNotes theme={theme} />
    </div>
  )
}

export default App
