import React, { useEffect, useState } from 'react';
import './CreatePlaylist.css';
import { useNavigate } from 'react-router-dom';

function CreatePlaylist() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [playlists, setPlaylists] = useState([]);
  const AUTH_TOKEN = sessionStorage.getItem('AUTH_TOKEN') || null;
  const navigate = useNavigate();

  const LOCAL_KEY = 'LOCAL_PLAYLISTS';

  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem(LOCAL_KEY)) || [];
    setPlaylists(existing);
  }, []);

  const saveToLocal = (newPlaylist) => {
    const existing = JSON.parse(localStorage.getItem(LOCAL_KEY)) || [];
    const updated = [newPlaylist, ...existing];
    localStorage.setItem(LOCAL_KEY, JSON.stringify(updated));
    setPlaylists(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert('Playlist name is required');
      return;
    }

    const playlistData = {
      name,
      description,
      cover_url: 'https://via.placeholder.com/140',
      id: Date.now(),
      songs: [],
    };

    if (AUTH_TOKEN) {
      try {
        const res = await fetch('https://api.hellothematic.com/api/v2/playlists', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${AUTH_TOKEN}`,
          },
          body: JSON.stringify({ name, description }),
        });

        if (!res.ok) throw new Error('Failed to create playlist');

        const created = await res.json();
        setPlaylists([created, ...playlists]);
        alert('Playlist created!');
        navigate('/');
      } catch (err) {
        console.error(err);
        alert('Something went wrong.');
      }
    } else {
      saveToLocal(playlistData);
      alert('Playlist saved locally!');
    }

    setName('');
    setDescription('');
  };

  return (
    <div className="create-playlist-container">
      <h2>Create New Playlist</h2>
      <form className="create-playlist-form" onSubmit={handleSubmit}>
        <label>
          Playlist Name
          <input
            type="text"
            placeholder="Enter playlist name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label>
          Description (optional)
          <textarea
            placeholder="Say something about this playlist..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <button type="submit" className="create-button">
          Create Playlist
        </button>
      </form>

      {playlists.length > 0 && (
        <div className="playlist-display">
          <h3>Your Playlists</h3>
          <div className="playlist-grid">
            {playlists.map((pl) => (
              <div className="playlist-card" key={pl.id}>
                <img src={pl.cover_url || 'https://via.placeholder.com/140'} alt="cover" />
                <div className="playlist-name">{pl.name}</div>
                <div className="playlist-desc">{pl.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default CreatePlaylist;
