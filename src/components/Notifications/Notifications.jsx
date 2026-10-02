
import doHubLogowhite from "../../assets/Do Hub White.png";
import { Link } from "react-router";
import "./Notifications.css";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
const notifications = [
  { id: 1, icon: "fa-heart", title: "Mona Ahmed liked your post", time: "2 minutes ago", unread: true },
  { id: 2, icon: "fa-user-plus", title: "Omar Hassan started following you", time: "1 hour ago", unread: true },
  { id: 3, icon: "fa-comment", title: "Salma left a comment on your post", time: "Yesterday", unread: false },
];

function Notifications() {
const { isDarkMode, setIsDarkMode } = useContext(ThemeContext);

  return (
    <main className="notifications-page">
            <aside className="side-bar">
              <img className="side-bar-logo" src={doHubLogowhite} alt="DoHub logo" />
              <Link to="/" className="side-bar-link"><i className="fa-solid fa-home" />Home</Link>
              <Link to="/search" className="side-bar-link"><i className="fa-solid fa-search" />Search</Link>
              <Link to="/reels" className="side-bar-link"><i className="fa-solid fa-video"></i>Reels</Link>
              <Link to="/chats" className="side-bar-link"><i className="fa-solid fa-message" />Chat</Link>
              <Link to="/notifications" className="side-bar-link active"><i className="fa-solid fa-bell" />Notifications</Link>
              <Link to="/tasks" className="side-bar-link"><i className="fa-solid fa-tasks" />Tasks</Link>
              <Link to="/profile" className="side-bar-link"><i className="fa-solid fa-user" />Profile</Link>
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
      <span className="toggle-circle" />
    </button>
  </div>
            </aside>

      <section className="notifications-content" aria-labelledby="notifications-title">
        <header className="notifications-header">
          <div>
            <p className="notifications-eyebrow">STAY IN THE LOOP</p>
            <h1 id="notifications-title">Notifications</h1>
          </div>
          <button type="button" className="mark-read-button" onClick={(event) => event.currentTarget.textContent = "All caught up"}>Mark all as read</button>
        </header>
        <div className="notification-list">
          {notifications.map((notification) => (
            <article className={`notification-item ${notification.unread ? "unread" : ""}`} key={notification.id}>
              <span className="notification-icon"><i className={`fa-solid ${notification.icon}`} aria-hidden="true" /></span>
              <div className="notification-copy">
                <p>{notification.title}</p>
                <time>{notification.time}</time>
              </div>
              {notification.unread && <span className="unread-dot" aria-label="Unread" />}
            </article>
          ))}
        </div>
      </section>


        <nav className="nav-bar notifications-mobile-nav" aria-label="Main navigation">
        <Link to="/" className="nav-link-mobile" aria-label="Home"><i className="fa-solid fa-home" /></Link>
        <Link to="/search" className="nav-link-mobile" aria-label="Search"><i className="fa-solid fa-search" /></Link>
        <Link to="/reels" className="nav-link-mobile" aria-label="Reels"><i className="fa-solid fa-video" /></Link>
        <Link to="/settings" className="nav-link-mobile " aria-label="Settings"><i className="fa-solid fa-gear" /></Link>
        <Link to="/tasks" className="nav-link-mobile" aria-label="Tasks" > <i className="fa-solid fa-tasks"></i></Link>
        <Link to="/profile" className="nav-link-mobile" aria-label="Profile"><i className="fa-solid fa-user" /></Link>
      </nav>
    </main>
  );
}

export default Notifications;
