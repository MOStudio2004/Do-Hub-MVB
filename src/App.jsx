import './App.css'
//import Login from './components/Login/Login'
import Tasks from './components/Tasks/Tasks'
import Home from './components/Home/Home'
import { Routes, Route } from 'react-router'
import Search from './components/Search/Searh'
function App() {
return(
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/Tasks" element={<Tasks />} />
    <Route path="/Search" element={<Search />} />
  </Routes>
)
}

export default App
