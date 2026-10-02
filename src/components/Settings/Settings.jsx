
import doHubLogowhite from "../../assets/Do Hub White.png";
import { Link } from "react-router";
import {
  UserRound,
  KeyRound,
  LockKeyhole,
  Ban,
  CircleHelp,
  FileText,
  ShieldCheck,
} from "lucide-react";
import "./Settings.css";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
function Settings() {
  const { isDarkMode, setIsDarkMode } = useContext(ThemeContext);
  return (
    <main className="settings-page">
      <aside className="side-bar">
        <img className="side-bar-logo" src={doHubLogowhite} alt="DoHub logo" />
        <Link to="/" className="side-bar-link">
          <i className="fa-solid fa-home" />
          Home
        </Link>
        <Link to="/search" className="side-bar-link">
          <i className="fa-solid fa-search" /> Search
        </Link>
        <Link to="/reels" className="side-bar-link">
          <i className="fa-solid fa-video"></i> Reels
        </Link>
        <Link to="/chats" className="side-bar-link">
          <i className="fa-solid fa-message" /> Chat
        </Link>
        <Link to="/notifications" className="side-bar-link">
          <i className="fa-solid fa-bell" /> Notifications
        </Link>
        <Link to="/tasks" className="side-bar-link">
          <i className="fa-solid fa-tasks" /> Tasks
        </Link>
        <Link to="/profile" className="side-bar-link">
          <i className="fa-solid fa-user" /> Profile
        </Link>
        <Link to="/settings" className="side-bar-link active">
          <i className="fa-solid fa-gear"></i>Settings
        </Link>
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
      <h1 className="settings-eyebrow">Settings</h1>

      <p className="settings-para">
        Manage your account,preferences and app settings.
      </p>

      <section className="account-section">
        <p className="account-eyebrow">Account</p>
        <Link className="account-section-link">
          <UserRound className="icon" />
          Personal information{" "}
        </Link>
        <p className="info-ex">Name,email,phone,birthday</p>
        <Link className="account-section-link">
          <KeyRound className="icon" />
          Change password{" "}
        </Link>
        <p className="info-ex">Keep your account secure</p>
        <Link className="account-section-link">
          <LockKeyhole className="icon" />
          Privacy and security{" "}
        </Link>
        <p className="info-ex">Manage your privacy settings</p>
      </section>
<section className="account-section-theme">
  <div className="theme-toggle-settings">
    <span className="dark-word-settings">Dark Mode</span>

    <button
      type="button"
      className={`toggle-btn-settings ${isDarkMode ? "on" : ""}`}
      onClick={() => setIsDarkMode(!isDarkMode)}
      aria-label="Toggle dark mode"
      aria-pressed={isDarkMode}
    >
      <span className="toggle-circle-settings" />
    </button>
  </div>
  </section>
      <section className="account-section">
        <p className="account-eyebrow">Prefrences</p>
        <Link className="account-section-link">
          <Ban className="icon" />
          Blocked accounts
        </Link>
        <p className="info-ex">Manage blocked users</p>
      </section>

      <section className="account-section">
        <p className="account-eyebrow">About</p>
        <Link className="account-section-link">
          <CircleHelp className="icon" />
          Help & Support{" "}
        </Link>
        <p className="info-ex">App version and useful links</p>
        <Link className="account-section-link">
          <FileText className="icon" />
          Terms of service{" "}
        </Link>
        <p className="info-ex">Read our terms</p>
        <Link className="account-section-link">
          <ShieldCheck className="icon" />
          Privacy policy{" "}
        </Link>
        <p className="info-ex">How we protect your data</p>
      </section>

      <nav
        className="nav-bar notifications-mobile-nav"
        aria-label="Main navigation"
      >
        <Link to="/" className="nav-link-mobile" aria-label="Home">
          <i className="fa-solid fa-home" />
        </Link>
        <Link to="/search" className="nav-link-mobile" aria-label="Search">
          <i className="fa-solid fa-search" />
        </Link>
        <Link to="/reels" className="nav-link-mobile" aria-label="Reels">
          <i className="fa-solid fa-video" />
        </Link>
        <Link
          to="/settings"
          className="nav-link-mobile active"
          aria-label="Settings"
        >
          <i className="fa-solid fa-gear" />
        </Link>
        <Link to="/tasks" className="nav-link-mobile" aria-label="Tasks">
          {" "}
          <i className="fa-solid fa-tasks"></i>
        </Link>
        <Link to="/profile" className="nav-link-mobile" aria-label="Profile">
          <i className="fa-solid fa-user" />
        </Link>
      </nav>
    </main>
  );
}

export default Settings;
