import { useState } from "react";
import { Link } from "react-router";
import doHubLogowhite from "../../assets/Do Hub White.png";
import "./Reels.css";
import reels from './videos'

import Reel from './Reel'


function Reels () {

  const [isDarkMode, setIsDarkMode] = useState(false);

    return(
        <>
      <aside className="side-bar">
        <img className="side-bar-logo" src={doHubLogowhite} alt="Do Hub" />
        <Link to="/" className="side-bar-link"><i className="fa-solid fa-home"/>Home</Link>
        <Link to="/search" className="side-bar-link"><i className="fa-solid fa-search" />Search</Link>
        <Link to="/reels" className="side-bar-link active"><i className="fa-solid fa-video"/>Reels</Link>
        <Link to="/chats" className="side-bar-link"><i className="fa-solid fa-message"/>Chat</Link>
        <Link to="/notifications" className="side-bar-link "><i className="fa-solid fa-bell"/> Notifications</Link>
        <Link to="/tasks" className="side-bar-link"><i className="fa-solid fa-tasks"/>Tasks</Link>
        <Link to="/profile" className="side-bar-link"><i className="fa-solid fa-user"/>Profile</Link>
        <Link to="/settings" className="side-bar-link"><i className="fa-solid fa-gear"/>Settings</Link>
        <div className="theme-toggle">
          <span>Dark Mode</span>
          <button
            type="button"
            className={`toggle-btn${isDarkMode ? " on" : ""}`}
            onClick={() => setIsDarkMode((current) => !current)}
            aria-label="Toggle dark mode"
            aria-pressed={isDarkMode}
          >
            <span className="toggle-circle" />
          </button>
        </div>
      </aside>





  
      
    {reels.map((reel) => (
<Reel key={reel.id} reel={reel} />
))}
      


            <div className="Nav-bar-mobile">
        <nav className="nav-bar" aria-label="Main navigation">
          <Link to="/" className="nav-link-mobile" aria-label="Home">
            <i className="fa-solid fa-home"></i>
          </Link>
          <Link to="/search" className="nav-link-mobile" aria-label="Search">
            <i className="fa-solid fa-search"></i>
          </Link>
          <Link to="/reels" className="nav-link-mobile  active" aria-label="Reels">
            <i className="fa-solid fa-video"></i>
          </Link>
          <Link to="/settings" className="nav-link-mobile" aria-label="Settings">
            <i className="fa-solid fa-gear"></i>
          </Link>
          <Link to="/tasks" className="nav-link-mobile" >
            <i className="fa-solid fa-tasks"></i>
          </Link>
          <Link to="/profile" className="nav-link-mobile" >
            <i className="fa-solid fa-user"></i>
          </Link>
        </nav>
      </div>
      </>
    )
}


export default Reels;