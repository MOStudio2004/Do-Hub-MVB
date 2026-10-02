import { stories } from "./Sories";
import { posts } from "./Posts";
import "./Home.css";
import { useRef, useState } from "react";
import doHubLogowhite from "../../assets/Do Hub White.png";
import { Link } from "react-router";
function Home() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const storiesRef = useRef(null);
  return (
    <>
    <main className="Home">
       <aside className="side-bar">
        <img className="side-bar-logo" src={doHubLogowhite}alt="logo" />
        <Link to="/" className="side-bar-link active" ><i className="fa-solid fa-home"></i>Home</Link>
        <Link to="/search" className="side-bar-link"><i className="fa-solid fa-search"></i> Search</Link>
        <Link to="reels" className="side-bar-link"><i className="fa-solid fa-video"></i> Reels</Link>
        <Link to="/chats" className="side-bar-link" ><i className="fa-solid fa-message"></i> Chat</Link>
        <Link to="/notifications" className="side-bar-link "><i className="fa-solid fa-bell" /> Notifications</Link>
        <Link to="/tasks" className="side-bar-link"> <i className="fa-solid fa-tasks"></i> Tasks</Link>
        <Link to="/profile" className="side-bar-link"><i className="fa-solid fa-user"></i> Profile</Link>
         <Link to="/settings" className="side-bar-link"><i className="fa-solid fa-gear"></i>Settings</Link>
        <div className="theme-toggle">
            <span>Dark Mode</span>
            <button
                type="button"
                className={`toggle-btn ${isDarkMode ? "on" : ""}`}
                onClick={() => setIsDarkMode(!isDarkMode)}
                aria-label="Toggle dark mode"
                aria-pressed={isDarkMode}
            >
                <span className="toggle-circle"></span>
            </button>
        </div>
       </aside>
      <header className="home-header">
        <h1 className="Home-title">DoHub</h1>
        <div className="head-container">
          <Link to="notifications" className="notification-btn" aria-label="Notifications">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
            </svg>
          </Link>
          <Link to="/chats" className="chats-btn" aria-label="Chats">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13" />
            </svg>
          </Link>
        </div>
      </header>
      <div className="stories-row">
        <button
          className="story-scroll-btn story-scroll-prev"
          type="button"
          aria-label="Previous stories"
          onClick={() => storiesRef.current?.scrollBy({ left: -360, behavior: "smooth" })}
        >
          <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
        </button>
        <div className="stories-container" ref={storiesRef}>
          {stories.map((story) => (
            <div className="story-item" key={story.username}>
              <img
                className="story-pfp"
                src={story.image}
                alt={`${story.username}'s profile`}
              />
              <p className="pfp-name">{story.username}</p>
            </div>
          ))}
        </div>
        <button
          className="story-scroll-btn story-scroll-next"
          type="button"
          aria-label="Next stories"
          onClick={() => storiesRef.current?.scrollBy({ left: 360, behavior: "smooth" })}
        >
          <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </button>
      </div>
      <div className="posts">
        {posts.map((post) => (
          <div key={post.username} className="post-frame">
            <div className="post-header">
              <img
                className="post-pfp"
                src={post.pfp}
                alt={`${post.name}'s profile`}
              />
              <div className="post-author">
                <p className="post-name">{post.name}</p>
                <p className="post-username">
                  {post.username} · {post.time}
                </p>
              </div>
              <button className="post-menu-btn" aria-label="Post options">
                ⋮
              </button>
            </div>
            <p className="post-text">{post.text}</p>
            <img src={post.image} alt="" className="image-post" />
            <div className="post-actions">
              <button type="button" className="Like-btn" aria-label="Like">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 10v11H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3Zm0 0 5-8a3 3 0 0 1 2 3l-1 5h6a3 3 0 0 1 3 3l-1 6a3 3 0 0 1-3 2H7" />
                </svg>
              </button>

              <button
                type="button"
                className="comment-btn"
                aria-label="Comment"
              >
                
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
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
          <Link to="/settings"  className="nav-link-mobile" aria-label="Settings">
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
    </>
  );
}

export default Home;
