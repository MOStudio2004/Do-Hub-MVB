import { useState } from "react";
import { Link } from "react-router";
import doHubLogowhite from "../../assets/Do Hub White.png";
import "./Reels.css";
import reels from './videos'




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





  
      
      {reels.map(reel => {
        return(
         <div key={reel.id} className="reel">
          <video className="reel-video" src={reel.video} autoPlay loop playsInline />

          <div className="reel-controls">
              <img className="reel-avatar" src={reel.avatar} alt="avatar" />
              <button type="button" className="reel-like-btn">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 10v11H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3Zm0 0 5-8a3 3 0 0 1 2 3l-1 5h6a3 3 0 0 1 3 3l-1 6a3 3 0 0 1-3 2H7" />
                </svg>
              </button>
                <button
                type="button"
                className="reel-comment-btn"
              >
                
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
                </svg>
              </button>

            <button type="button" className="reel-menu-btn" aria-label="Post options">
                ⋮
              </button>
          </div>
          </div>
        )
      })}
      


  
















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