import {account} from "./MyAccount.js"
import doHubLogowhite from "../../assets/Do Hub White.png";
import { Link } from "react-router";
import { useState } from "react";
import './Profile.css'
import {posts} from '../Home/Posts.js'
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
function Profile () {

const { isDarkMode, setIsDarkMode } = useContext(ThemeContext);
const [filter, setFilter] = useState("posts");

function filterButtons (value){
  setFilter(value)
}
const filteredPosts =
posts.filter(post => post.name.includes("Mohamed Mokhtar"))



    return(
        <>
        <div className="side-bar">
        <img className="side-bar-logo" src={doHubLogowhite}alt="logo" />
        <Link to="/" className="side-bar-link" ><i className="fa-solid fa-home"></i>Home</Link>
        <Link to="/search" className="side-bar-link"><i className="fa-solid fa-search"></i> Search</Link>
        <Link to="/reels" className="side-bar-link"><i className="fa-solid fa-video"></i> Reels</Link>
        <Link to="/chats" className="side-bar-link" ><i className="fa-solid fa-message"></i> Chat</Link>
        <Link to="/notifications" className="side-bar-link "><i className="fa-solid fa-bell" /> Notifications</Link>
        <Link to="/tasks" className="side-bar-link"> <i className="fa-solid fa-tasks"></i> Tasks</Link>
        <Link to="/profile" className="side-bar-link active"><i className="fa-solid fa-user"></i> Profile</Link>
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
        {account.map(acc => {
            return(
                <>
                <div className="head-profile-container">
                    <img src={acc.profilephoto} alt="pfp" className="profile-page-img" />
                    <p className="pf-name">{acc.name}</p>
                    <p className="pf-user-name"><span>{acc.title}</span>  <span className="dot">~</span> {acc.userName}</p>
                    <p className="pf-bio">{acc.bio}</p>
                </div>
                <div className="pf-btn">
                  <button className="pf-edit"><i className="fa-solid fa-pencil"></i>Edit profile</button>
                  <button className="pf-share"><i className="fa-solid fa-share"></i>Share</button>
                </div>
                <nav className="pf-nav">
                  <button className="pf-filter" onClick={() => filterButtons("posts")}>Posts</button>
                  <button className="pf-filter" onClick={() => filterButtons("photos")}>Photos</button>
                </nav>
                <hr className="hr" />
                {filteredPosts.length === 0 ? (<p className="no-post-found">No posts yet.</p>) :
                filter === "photos" ? (
                  <div className="photos-pf-container">
                    {filteredPosts.map(post => (
                      <img key={post.username} className="pf-filter-ph" src={post.image} alt="" />
                    ))}
                  </div>
                ) : filteredPosts.map(post => (
            <div className="posts" key={post.username}>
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
      </div>))}
                </>
            )
        })}
        <nav className="nav-bar" aria-label="Main navigation">
          <Link to="/" className="nav-link-mobile" aria-label="Home">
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
          <Link to="/tasks" className="nav-link-mobile" aria-label="Tasks">
            <i className="fa-solid fa-tasks"></i>
          </Link>
          <Link to="/profile" className="nav-link-mobile active" aria-label="Profile">
            <i className="fa-solid fa-user"></i>
          </Link>
        </nav>
        </>
    )
}

export default Profile
