import './App.css'
//import Login from './components/Login/Login'
import Tasks from './components/Tasks/Tasks'
import Home from './components/Home/Home'
import { Routes, Route } from 'react-router'
import Search from './components/Search/Searh'
import Profile from './components/Profile/Profile'
import Chats from './components/Chats/Chats'
import Notifications from './components/Notifications/Notifications'
import Settings from './components/Settings/Settings'
import Reels from './components/Reels/Reels'
import { useState , useEffect } from 'react'
import { ThemeContext } from "./context/ThemeContext";
function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  useEffect(() => {
  document.body.classList.toggle("dark", isDarkMode);
}, [isDarkMode]);
return(
  <ThemeContext.Provider value={{ isDarkMode, setIsDarkMode }}>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/Tasks" element={<Tasks />} />
    <Route path="/Search" element={<Search />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/chats" element={<Chats />} />
    <Route path="/notifications" element={<Notifications />} />
    <Route path="/settings" element={<Settings />} />
    <Route path="/reels" element={<Reels />} />
  </Routes>
  </ThemeContext.Provider>
)
}

export default App
