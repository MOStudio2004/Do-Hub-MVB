import { useState } from "react";
import { Link } from "react-router";
import { chatData } from "./datachat";
import doHubLogowhite from "../../assets/Do Hub White.png";
import "./Chats.css";

function Chats() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredChats = chatData.filter((chat) =>
    `${chat.name} ${chat.text}`.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <main className={`chats-page${isDarkMode ? " chats-dark" : ""}`}>
      <aside className="side-bar">
        <img className="side-bar-logo" src={doHubLogowhite} alt="Do Hub" />
        <Link to="/" className="side-bar-link"><i className="fa-solid fa-home"/>Home</Link>
        <Link to="/search" className="side-bar-link"><i className="fa-solid fa-search" />Search</Link>
        <Link to="/reels" className="side-bar-link"><i className="fa-solid fa-video"/>Reels</Link>
        <Link to="/chats" className="side-bar-link active"><i className="fa-solid fa-message"/>Chat</Link>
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

      <section className="chats-content" aria-label="Chats">
        <header className="chat-page-head">
          <h1 className="chat-page-title">Chats</h1>
        </header>

        <label className="search-field-chats">
          <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
          <input
            className="chat-search"
            type="search"
            placeholder="Search chats"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            aria-label="Search chats"
          />
        </label>

        <div className="chats-container">
          {filteredChats.length ? filteredChats.map((chat) => (
            <article className="chat-row" key={chat.id}>
              <div className="image-chat-container">
                <img className="chat-pfp" src={chat.pfp} alt="" />
              </div>
              <div className="name-message-container">
                <p className="name-chat">{chat.name}</p>
                <p className="chat-message">{chat.text}</p>
              </div>
              <div className="chat-time-container">
                <p className="message-time">{chat.time}</p>
              </div>
            </article>
          )) : <p className="empty-chats">No chats found.</p>}
        </div>
      </section>

      <div className="Nav-bar-mobile">
        <nav className="nav-bar" aria-label="Main navigation">
          <Link to="/" className="nav-link-mobile active" aria-label="Home">
            <i className="fa-solid fa-home"></i>
          </Link>
          <Link to="/search" className="nav-link-mobile" aria-label="Search">
            <i className="fa-solid fa-search"></i>
          </Link>
          <Link to="/reels" className="nav-link-mobile" aria-label="Reels">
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
    </main>
  );
}

export default Chats;
