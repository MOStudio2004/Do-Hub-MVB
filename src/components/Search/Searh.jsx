import results from './results'
import './Search.css'
import {posts} from '../Home/Posts'
import { useState } from 'react';
import doHubLogowhite from "../../assets/Do Hub White.png";
import { Link } from "react-router";
function Search () {
const [isDarkMode, setIsDarkMode] = useState(false);
const [value , setValue] = useState("");
const [activeFilter, setActiveFilter] = useState("All");
const searchResult = value.trim() === ""
  ? [] : results.filter(result => result.username.toLocaleLowerCase().includes(value.trim().toLocaleLowerCase()));

const postsSearch = value.trim() === ""
  ? []
  : posts.filter(post => `${post.text} ${post.name} ${post.username}`.toLocaleLowerCase().includes(value.trim().toLocaleLowerCase()));
const showPeople = activeFilter !== "Posts";
const showPosts = activeFilter !== "People";
const hasResults = (showPeople && searchResult.length > 0) || (showPosts && postsSearch.length > 0);
    return(
        <>
        <main className="search-page">
        <div className="side-bar">
        <img className="side-bar-logo" src={doHubLogowhite}alt="logo" />
        <Link to="/" className="side-bar-link" ><i className="fa-solid fa-home"></i>Home</Link>
        <Link to="/search" className="side-bar-link active"><i className="fa-solid fa-search"></i> Search</Link>
        <Link to="/reels" className="side-bar-link"><i className="fa-solid fa-video"></i> Reels</Link>
        <Link to="/chats" className="side-bar-link" ><i className="fa-solid fa-message"></i> Chat</Link>
        <Link to="/notifications" className="side-bar-link"><i className="fa-solid fa-bell" /> Notifications</Link>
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
       </div>
       <header className='search-container'>
            <div className="search-field">
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
              <input value={value} onChange={(e) => setValue(e.target.value)} className='search-bar' type="search" placeholder="Search people and posts" aria-label="Search people and posts" />
              {value && <button type="button" className="search-clear" onClick={() => setValue("")} aria-label="Clear search">×</button>}
            </div>
       </header>
       <nav className='nav-container'>
        {["All", "People", "Posts"].map(filter => (
          <button key={filter} type="button" className="nab-btn" aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter}</button>
        ))}
       </nav>
       {value.trim() && <p className="result-p">Results for <strong>“{value.trim()}”</strong></p>}
<div className="results-search">
  {value.trim() !== "" && showPeople && searchResult.map(result => (
        <div className="search-link" key={result.id}>
          <a href={result.url}>
            <img
              className="search-image"
              src={result.image}
              alt=""
            />

            <div className="name-container">
              <h3 className="search-name">{result.username}</h3>
            </div>
          </a>
        </div>
  ))}

<div className="search-posts">
  {value.trim() !== "" && showPosts && postsSearch.map(post => (
          <article key={post.id} className="search-post-card">
            <div className="search-post-header">
              <img
                className="search-post-avatar"
                src={post.pfp}
                alt={`${post.name}'s profile`}
              />
              <div className="search-post-author">
                <p className="search-post-name">{post.name}</p>
                <p className="search-post-meta">
                  {post.username} · {post.time}
                </p>
              </div>
              <button type="button" className="search-post-menu" aria-label="Post options">
                ⋮
              </button>
            </div>
            <p className="search-post-text">{post.text}</p>
            <img src={post.image} alt="" className="search-post-image" />
            <div className="search-post-actions">
              <button type="button" className="search-post-action" aria-label="Like">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 10v11H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3Zm0 0 5-8a3 3 0 0 1 2 3l-1 5h6a3 3 0 0 1 3 3l-1 6a3 3 0 0 1-3 2H7" />
                </svg>
              </button>

              <button
                type="button"
                className="search-post-action"
                aria-label="Comment"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
                </svg>
              </button>
            </div>
          </article>
  ))}
</div>
  {value.trim() !== "" && !hasResults && <p>No results found</p>}
</div>
        <nav className="nav-bar" aria-label="Main navigation">
          <Link to="/" className="nav-link-mobile" aria-label="Home">
            <i className="fa-solid fa-home"></i>
          </Link>
          <Link to="/search" className="nav-link-mobile active" aria-label="Search">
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
        </main>
        </>
    )
}


export default Search;
