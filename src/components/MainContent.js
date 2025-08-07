import React, { useEffect, useState } from 'react';
import './MainContent.css';
import AddPlaylist from './PlayList';

import addBtnIcon from '../assets/addbtn.png';
import dwnBtnIcon from '../assets/dwnbtn.png';

import tiktokLogo from '../assets/tiktok.jpg';
import thematicLogo from '../assets/thematic.jpg';
import beehiivLogo from '../assets/beehiiv.jpg';
import invideoLogo from '../assets/invideo.jpg';
import fiverrLogo from '../assets/fiver.jpg';
import thematicStoreLogo from '../assets/thematicstore.jpg';
import spikersLogo from '../assets/spikers.jpg';
import laterLogo from '../assets/later.jpg';
import shutterstockLogo from '../assets/shutterstock.jpg';
import podiaLogo from '../assets/podia.jpg';
import vidiqLogo from '../assets/vidlq.jpg';
import ecammLogo from '../assets/ecamm.jpg';

// dnd-kit imports
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {CSS} from '@dnd-kit/utilities';

// Perks data
const perksData = [
  { name: "TikTok Shop Creators", logo: tiktokLogo, description: "We’re inviting select creators...", link: "#" },
  { name: "Thematic", logo: thematicLogo, description: "Join Thematic’s Affiliate Program...", link: "#" },
  { name: "beehiiv", logo: beehiivLogo, description: "beehiiv empowers you to create...", link: "#" },
  { name: "InVideo", logo: invideoLogo, description: "InVideo helps you to transform content...", link: "#" },
  { name: "Fiverr", logo: fiverrLogo, description: "Fiverr is the world's leading freelance...", link: "#" },
  { name: "Thematic Store", logo: thematicStoreLogo, description: "Explore exclusive creator merch...", link: "#" },
  { name: "Spikerz", logo: spikersLogo, description: "Spikerz offers cutting-edge cybersecurity...", link: "#" },
  { name: "Later", logo: laterLogo, description: "Later is the all-in-one social platform...", link: "#" },
  { name: "Podia", logo: podiaLogo, description: "Podia helps you build websites...", link: "#" },
  { name: "Shutterstock", logo: shutterstockLogo, description: "Everything you need to create standout designs...", link: "#" },
  { name: "vidIQ", logo: vidiqLogo, description: "vidIQ helps boost your YouTube views...", link: "#" },
  { name: "ecamm", logo: ecammLogo, description: "ecamm is the leading live streaming tool for Mac.", link: "#" }
];

// Sortable item component for dnd-kit
function SortableItem({id, song}) {
  const {attributes, listeners, setNodeRef, transform, transition} = useSortable({id});
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    border: '1px solid #ccc',
    padding: '8px',
    marginBottom: '8px',
    backgroundColor: 'white',
    borderRadius: '5px',
    display: 'flex',
    alignItems: 'center',
    cursor: 'grab',
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <img src={song.album_art_thumbnail_url} alt={song.name} width={50} height={50} style={{marginRight: 10, borderRadius: 4}} />
      <div>
        <div><strong>{song.name}</strong></div>
        <div>{song.artist_name}</div>
      </div>
    </div>
  );
}

const MainContent = () => {
  const [songs, setSongs] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [aesthetics, setAesthetics] = useState([]);
  const [tags, setTags] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [userPoints, setUserPoints] = useState(null);
  const [userRank, setUserRank] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedSong, setSelectedSong] = useState(null);
  const [userId, setUserId] = useState(null);
  const [recommendedCreators, setRecommendedCreators] = useState([]);
  const [recommendedArtists, setRecommendedArtists] = useState([]);
  const [recentDownloads, setRecentDownloads] = useState([]);
  const AUTH_TOKEN = sessionStorage.getItem('AUTH_TOKEN') || '03ee42b46e36d2d77dbf06a93a65347b';

  // Playlist state with drag and drop
  const [playlist, setPlaylist] = useState([]);

  const handleDownload = (song) => {
  if (!AUTH_TOKEN) return;
  const downloadsKey = `recentDownloads_${AUTH_TOKEN}`;
  const existing = JSON.parse(localStorage.getItem(downloadsKey)) || [];
  const updated = [song, ...existing.filter(s => s.id !== song.id)].slice(0, 3);
  localStorage.setItem(downloadsKey, JSON.stringify(updated));
  setRecentDownloads(updated);
};

const followUser = (id, type) => {
  console.log(`Follow ${type}:`, id);
  // You can expand this to actually trigger a follow API or state update
};


  // Sensors for dnd-kit
  const sensors = useSensors(
    useSensor(PointerSensor, {activationConstraint: {distance: 5}})
  );

  // Load user ID
  useEffect(() => {
    let id = null;
    try {
      id = window?.__THEMATIC_INITIAL_STATE__?.auth?.user?.id;
    } catch (e) {
      console.warn("Failed to read user ID:", e);
    }
    setUserId(id || 6);
  }, []);
  // Fetch featured songs and albums
  useEffect(() => {
    if (!AUTH_TOKEN) return;
    const fetchSongs = async () => {
      try {
        const response = await fetch(`https://api.hellothematic.com/api/v2/songs/featured`, {
          headers: { Authorization: `Bearer ${AUTH_TOKEN}` }
        });
        const data = await response.json();
        setSongs(data.items?.slice(0, 10) || []);
        if (data.items?.[0]?.artist_id) {
          const artistId = data.items[0].artist_id;
          const albumRes = await fetch(`https://api.hellothematic.com/api/v2/artists/${artistId}/albums`, {
            headers: { Authorization: `Bearer ${AUTH_TOKEN}` }
          });
          const albumData = await albumRes.json();
          setAlbums(albumData.items?.slice(3, 6) || []);
        }
      } catch (error) {
        console.error('Failed to fetch featured songs or albums:', error);
      }
    };
    fetchSongs();
  }, [AUTH_TOKEN]);

  // Load playlist from localStorage
  useEffect(() => {
    const savedPlaylist = JSON.parse(localStorage.getItem('ADDED_SONGS')) || [];
    setPlaylist(savedPlaylist);
  }, []);

  // Fetch aesthetics data
  useEffect(() => {
    if (!AUTH_TOKEN || !userId) return;
    const fetchAesthetics = async () => {
      try {
        const res = await fetch(`https://api.hellothematic.com/api/v2/users/${userId}/top_genres_and_keywords`, {
          headers: { Authorization: `Bearer ${AUTH_TOKEN}` }
        });
        const data = await res.json();
        setAesthetics(data.genres?.slice(0, 6) || []);
      } catch (error) {
        console.error('Failed to fetch aesthetic data:', error);
      }
    };
    fetchAesthetics();
  }, [AUTH_TOKEN, userId]);

  // Fetch tags
  useEffect(() => {
    if (!AUTH_TOKEN) return;
    fetch("https://api.hellothematic.com/api/v2/tags", {
      headers: { Authorization: `Bearer ${AUTH_TOKEN}` }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setTags(data.slice(0, 6));
        } else {
          console.error("Unexpected tags response:", data);
        }
      });
  }, [AUTH_TOKEN]);

  // Fetch leaderboard data
  useEffect(() => {
    if (!AUTH_TOKEN || !userId) return;
    const fetchLeaderboard = async () => {
      try {
        const res = await fetch(`https://api.hellothematic.com/api/v2/activity_points`, {
          headers: { Authorization: `Bearer ${AUTH_TOKEN}` }
        });
        const data = await res.json();
        const items = data?.items || [];
        items.sort((a, b) => b.points - a.points);
        setLeaderboard(items.slice(0, 5));
        const userIndex = items.findIndex(item => item.user_id === userId);
        if (userIndex >= 0) {
          setUserRank(userIndex + 1);
          setUserPoints(items[userIndex].points);
        }
      } catch (error) {
        console.error("Failed to fetch leaderboard data:", error);
      }
    };
    fetchLeaderboard();
  }, [AUTH_TOKEN, userId]);

  // Fetch recommendations (creators & artists)
  useEffect(() => {
    if (!AUTH_TOKEN) return;
    const fetchSuggestions = async () => {
      try {
        const [creatorsRes, artistsRes] = await Promise.all([
          fetch(`https://api.hellothematic.com/api/v2/creators/trending`, {
            headers: { Authorization: `Bearer ${AUTH_TOKEN}` }
          }),
          fetch(`https://api.hellothematic.com/api/v2/artists/trending`, {
            headers: { Authorization: `Bearer ${AUTH_TOKEN}` }
          })
        ]);
        const creatorsData = await creatorsRes.json();
        const artistsData = await artistsRes.json();
        setRecommendedCreators(creatorsData.items?.slice(0, 10) || []);
        setRecommendedArtists(artistsData.items?.slice(0, 10) || []);
      } catch (error) {
        console.error('Failed to fetch creators or artists:', error);
      }
    };
    fetchSuggestions();
  }, [AUTH_TOKEN]);

  // Handle adding a song to the playlist
  const handleSongAdded = (song) => {
    if (playlist.find(s => s.id === song.id)) return; // prevent duplicates
    const updatedPlaylist = [song, ...playlist];
    setPlaylist(updatedPlaylist);
    localStorage.setItem('ADDED_SONGS', JSON.stringify(updatedPlaylist));
  };

  // Drag & drop handler for reordering playlist
  const handleDragEnd = (event) => {
    const {active, over} = event;
    if (active.id !== over.id) {
      const oldIndex = playlist.findIndex(item => item.id === active.id);
      const newIndex = playlist.findIndex(item => item.id === over.id);
      const newPlaylist = arrayMove(playlist, oldIndex, newIndex);
      setPlaylist(newPlaylist);
      localStorage.setItem('ADDED_SONGS', JSON.stringify(newPlaylist));
    }
  };
return (
  <div className="main-content-wrapper">
    <h1 className="main-title">Made for michel abboud</h1>
    <div className="main-columns">
      {/* LEFT COLUMN */}
      <div className="left-column">
        <div className="card">
          <h2 className="section-title">Weekly Matches Just for You</h2>
          <p>The best songs matched to your video themes and favorite types of music. Updated every week 🖐️</p>
          <div className="playlist-grid">
            {songs.map(song => (
              <div key={song.id} className="playlist-item">
                <img src={song.album_art_thumbnail_url} alt={song.name} className="playlist-cover" />
                <div className="playlist-info">
                  <span className="playlist-title">{song.name}</span>
                  <span className="playlist-artist">{song.artist_name}</span>
                </div>
                <div className="playlist-actions">
                  {song.downloadable && (
                    <img
                      src={dwnBtnIcon}
                      alt="Download"
                      className="playlist-action-icon"
                      onClick={() => handleDownload(song)}
                    />
                  )}
                  <img
                    src={addBtnIcon}
                    alt="Add"
                    className="playlist-action-icon"
                    onClick={() => {
                      handleSongAdded(song);
                      alert(`${song.name} added to your playlist!`);
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {recentDownloads.length > 0 && (
          <div className="card">
            <h2 className="section-title">Recently Downloaded</h2>
            <div className="playlist-grid">
              {recentDownloads.map(song => (
                <div key={song.id} className="playlist-item">
                  <img src={song.album_art_thumbnail_url} alt={song.name} className="playlist-cover" />
                  <div className="playlist-info">
                    <span className="playlist-title">{song.name}</span>
                    <span className="playlist-artist">{song.artist_name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Playlist Wrapper with DragDropContext */}
        {playlist.length > 0 && (
          <div className="card playlist-wrapper">
            <h2>Your Playlist (Drag to Reorder)</h2>
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={playlist.map(item => item.id)} strategy={verticalListSortingStrategy}>
                <div className="playlist-grid">
                  {playlist.map(song => (
                    <SortableItem key={song.id} id={song.id} song={song} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </div>
        )}
        {/* Other cards: Aesthetic, Jump Back To, AI Search */}
        <div className="card">
          <h2 className="section-title">Your Aesthetic</h2>
          <p className="section-subtitle">Songs matched to your personal vibe</p>
          <div className="aesthetic-genre-grid">
            {aesthetics.map(genre => (
              <div key={genre.id} className="aesthetic-genre-card">
                <img src={genre.image_url} alt={genre.name} className="aesthetic-genre-image" />
                <p className="aesthetic-genre-name">{genre.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Jump Back To</h2>
          <p className="section-subtitle">Quickly access your most frequently listened-to music</p>
          <div className="jumpback-grid">
            {tags.map(tag => (
              <div key={tag.id} className="jumpback-item">
                <img src={tag.thumbnail_image_url} alt={tag.name} className="jumpback-cover" />
                <div className="jumpback-info">
                  <h3 className="jumpback-title">{tag.name}</h3>
                  <p className="jumpback-description">Explore the genre</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ai-search-card">
          <div className="ai-search-wrapper">
            <h2 className="ai-search-title">
              What are you <span role="img" aria-label="sparkles">❇️</span> creating today? 🎬
            </h2>
            <p className="ai-search-description">
              Describe your video and we'll recommend songs that best match your content with
              <a href="/trackmatic-ai-search" className="ai-search-link"> TrackMatic</a>,
              your personal AI music supervisor.
            </p>
            <div className="ai-search-input-wrapper">
              <div className="ai-search-input">
                <input placeholder="Search AI for the Best Blog Tunes" />
                <button type="button" className="ai-search-button">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M15.75 15.75L12.4875 12.4875M14.25 8.25C14.25 11.5637 11.5637 14.25 8.25 14.25C4.93629 14.25 2.25 11.5637 2.25 8.25C2.25 4.93629 4.93629 2.25 8.25 2.25C11.5637 2.25 14.25 4.93629 14.25 8.25Z"
                      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
          <svg className="ai-graphic-line purple-line" viewBox="0 0 492 195" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M-20 155.861C-0.447388 68.0121 39.7859 1 100.7 1C184.738 1 174.586 178.95 236.064 178.95C279.493 178.95 291.676 105.517 338.151 102.364C396.245 98.4217 396.245 221.184 491 224"
              stroke="#9357E8" strokeWidth="2" />
          </svg>
          <svg className="ai-graphic-line pink-line" viewBox="0 0 464 122" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.27533 177.014C-2.20941 117.006 17.4121 61.442 72.8509 37.8924C149.336 5.40253 185.227 115.572 241.179 91.8038C280.705 75.0137 273.169 26.4613 314.667 6.611C366.54 -18.2019 397.674 55.093 484.627 20.1413"
              stroke="#F21B91" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="right-column">
        <div className="card points-card">
          <div className="points-header">
            <h2 className="section-title">Points Leaderboard</h2>
            <img className="points-logo" src="https://static.thenounproject.com/png/2366538-200.png" alt="points logo" />
          </div>
          <p className="points-subtitle">Check out this week's top 5 points leaders</p>
          <div className="points-top">
            {leaderboard.slice(0, 3).map((user, i) => (
              <div key={user.id} className="points-user">
                <img className="points-avatar" src={user.avatar || `https://i.pravatar.cc/50?img=${i + 11}`} alt={user.name} />
                <p className="points-name">{user.name}</p>
                <div className="points-score">{user.points} Points</div>
                <div className={`points-rank ${i === 0 ? 'pink' : i === 1 ? 'green' : 'purple'}`}>{i + 1}</div>
              </div>
            ))}
          </div>
          <div className="points-list">
            {leaderboard.slice(3).map((user, idx) => (
              <div key={user.id} className={`points-row ${user.user_id === userId ? 'highlighted' : ''}`}>
                <div className="points-position">#{idx + 4}</div>
                <img className="points-avatar-small" src={user.avatar || `https://i.pravatar.cc/40?img=${idx + 14}`} alt={user.name} />
                <div className="points-username">{user.name}</div>
                <div className="points-userpoints">{user.points} Points</div>
                <div className="points-star">⭐</div>
              </div>
            ))}
          </div>
          {userPoints != null && userRank != null && (
            <>
              <p className="points-footer">You are ranked #{userRank} with {userPoints} points</p>
              <a href="#" className="points-earn-link">Earn More Points</a>
            </>
          )}
        </div>

        <div className="card">
          <h2 className="section-title">Perks & Offers for you</h2>
          <div className="perks-wrapper">
            {perksData.map((perk, index) => (
              <a key={index} href={perk.link} className="perk-item" target="_blank" rel="noreferrer">
                <img src={perk.logo} alt={perk.name} className="perk-logo" />
                <div className="perk-details">
                  <div className="perk-title">{perk.name}</div>
                  <div className="perk-description">{perk.description}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="recommend-wrapper">
          <div className="recommend-section">
            <h3>Creators you might like</h3>
            <div className="recommend-scrollable">
              {recommendedCreators.map(cr => (
                <div key={cr.id} className="recommend-user">
                  <img src={cr.profile_image_url} alt={cr.profile_name} className="recommend-avatar" />
                  <div>
                    <div className="recommend-name">{cr.profile_name}</div>
                  </div>
                  <button className="follow-btn" onClick={() => followUser(cr.id, 'creator')}>Follow</button>
                </div>
              ))}
            </div>
          </div>
          <div className="recommend-section">
            <h3>Artists you might like</h3>
            <div className="recommend-scrollable">
              {recommendedArtists.map(art => (
                <div key={art.id} className="recommend-user">
                  <img src={art.profile_image_url} alt={art.profile_name} className="recommend-avatar" />
                  <div>
                    <div className="recommend-name">{art.profile_name}</div>
                  </div>
                  <button className="follow-btn" onClick={() => followUser(art.id, 'artist')}>Follow</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
};

export default MainContent;
