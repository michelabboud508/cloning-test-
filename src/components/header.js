import React, { useState, useRef, useEffect } from "react";
import { FaBell } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import logo from "../assets/thematic_logo.png";
import userImage from "../assets/user_image.jpg";
import AddChannelModal from "./AddChannelModal";
import PlayList from "./PlayList";  // instead of PlaylistModal

import "./Header.css";

const Header = ({ onUpgradeClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isAddChannelModalOpen, setIsAddChannelModalOpen] = useState(false);
  const [isPlaylistModalOpen, setIsPlaylistModalOpen] = useState(false);  // <-- playlist modal state
  const [searchKeyword, setSearchKeyword] = useState("");
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const handleClickOutside = (e) => {
    if (menuRef.current && !menuRef.current.contains(e.target)) {
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isMobileNavOpen) {
      document.body.classList.add("mobile-nav-open");
    } else {
      document.body.classList.remove("mobile-nav-open");
    }
  }, [isMobileNavOpen]);

  const routeToError = () => {
    setIsMenuOpen(false);
    navigate("/error");
  };

  const handleSearch = () => {
    if (searchKeyword.trim() !== "") {
      navigate(`/error?query=${encodeURIComponent(searchKeyword.trim())}`);
      setSearchKeyword("");
      setIsMobileNavOpen(false); // ✅ closes mobile nav
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // Open Playlist modal & close menu
  const openPlaylistModal = () => {
    setIsPlaylistModalOpen(true);
    setIsMenuOpen(false);
  };

  // Close Playlist modal
  const closePlaylistModal = () => {
    setIsPlaylistModalOpen(false);
  };

  return (
    <>
      {!isMobileNavOpen && (
        <header className="header">
          <div className="header-left">
            <img src={logo} alt="Thematic Logo" className="header-logo" />
            <button className="header-upgrade" onClick={onUpgradeClick}>
              Upgrade Plan
            </button>
          </div>

          <div className="header-search">
            <input
              type="text"
              placeholder="Search"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              className="custom-search-input"
            />
            <div className="search-divider"></div>
            <div className="search-icon-right" onClick={handleSearch}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                width="20"
                height="20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 2a8 8 0 105.293 14.293l4.853 4.854a1 1 0 001.414-1.414l-4.854-4.853A8 8 0 0010 2zM4 10a6 6 0 1112 0 6 6 0 01-12 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>

          <div className="header-right">
            <nav className="header-links">
              <a href="/error" className="header-link active">For You</a>
              <a href="/error" className="header-link">Songs</a>
              <a href="/error" className="header-link">Playlists</a>
              <a href="/error" className="header-link points">★ Points</a>
            </nav>

            <FaBell className="header-icon" />
            <img
              src={userImage}
              alt="User"
              className="header-profile"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            />
            <button className="hamburger" onClick={() => setIsMobileNavOpen(true)}>
              ☰
            </button>

            {isMenuOpen && (
              <div className="profile-menu" ref={menuRef}>
                <img src={userImage} alt="Profile" className="menu-profile-image" />
                <div className="email">michelabboud507@gmail.com</div>
                <button
                  className="add-channel-btn"
                  onClick={() => {
                    setIsAddChannelModalOpen(true);
                    setIsMenuOpen(false);
                  }}
                >
                  Add Channel →
                </button>
                <hr />
                <div className="menu-item" onClick={routeToError}>✅ Licenses & Downloads</div>
                <div className="menu-item" onClick={openPlaylistModal}>🎵 My Playlists</div> {/* OPEN modal */}
                <div className="menu-item" onClick={routeToError}>🔥 Trackfluencer</div>
                <div className="menu-item" onClick={routeToError}>💎 Points</div>
                <div className="menu-item" onClick={routeToError}>⚙️ Settings</div>
                <div className="menu-item" onClick={routeToError}>🚪 Logout</div>
              </div>
            )}
          </div>
        </header>
      )}

      {isMobileNavOpen && (
        <div className="mobile-nav">
          <div className="mobile-top">
            <div className="mobile-header-content">
              <img src={logo} alt="Thematic Logo" className="mobile-logo-centered" />
              <div className="social-bar">
                <a href="https://www.youtube.com/hellothematic" target="_blank" rel="noreferrer">
                  <i className="fab fa-youtube social-media-icon" />
                </a>
                <a href="https://open.spotify.com/user/hellothematic" target="_blank" rel="noreferrer">
                  <i className="fab fa-spotify social-media-icon" />
                </a>
                <a href="https://www.facebook.com/hellothematic" target="_blank" rel="noreferrer">
                  <i className="fab fa-facebook social-media-icon" />
                </a>
                <a href="https://twitter.com/hellothematic" target="_blank" rel="noreferrer">
                  <i className="fab fa-twitter social-media-icon" />
                </a>
                <a href="https://www.instagram.com/hellothematic" target="_blank" rel="noreferrer">
                  <i className="fab fa-instagram social-media-icon" />
                </a>
                <a href="https://www.tiktok.com/@hellothematic" target="_blank" rel="noreferrer">
                  <i className="fab fa-tiktok social-media-icon" />
                </a>
              </div>
            </div>
            <button className="close-mobile" onClick={() => setIsMobileNavOpen(false)}>✕</button>
          </div>

          <div className="header-search mobile-search">
            <input
              type="text"
              placeholder="Search"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              className="custom-search-input"
            />
            <div className="search-icon-right" onClick={handleSearch}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
                <path fillRule="evenodd" d="M10 2a8 8 0 105.293 14.293l4.853 4.854a1 1 0 001.414-1.414l-4.854-4.853A8 8 0 0010 2zM4 10a6 6 0 1112 0 6 6 0 01-12 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>

          <div className="mobile-menu">
            <a href="/error">🏠 Home</a>
            <a href="/error">🔍 Discover</a>
            <a href="/error">🎵 Songs</a>
            <a href="/error">▶️ Playlists</a>
            <a href="/error">✅ Licenses</a>
            <a href="/error">🔥 Trackfluencer</a>
            <a href="/error">✨ Points (70)</a>
            <a href="/error">Help Center</a>
            <a href="/error">How it Works</a>
            <a href="/error">Privacy and Terms</a>
            <a href="/error">Contact Us</a>
            <a href="/error">Login</a>
            <a href="/error">🚪 Log out</a>
          </div>
        </div>
      )}

      {/* AddChannel Modal */}
      {isAddChannelModalOpen && (
        <AddChannelModal onClose={() => setIsAddChannelModalOpen(false)} />
      )}

      {/* Playlist Modal */}
  {isPlaylistModalOpen && (
  <PlayList
    onClose={closePlaylistModal}
    song={{ id: null, name: 'No song selected' }} // optional fix
  />
)}

    </>
  );
};

export default Header;

