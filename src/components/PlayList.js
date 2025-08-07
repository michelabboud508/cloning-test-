import React, { useEffect, useState } from 'react';
import './PlayList.css';

function PlayList({ song, onClose, onSongAdded }) {
  const [playlists, setPlaylists] = useState([]);
  const LOCAL_KEY = 'LOCAL_PLAYLISTS';
  const ADDED_SONGS_KEY = 'ADDED_SONGS';

  // Load playlists only from localStorage once on mount
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_KEY);
    setPlaylists(stored ? JSON.parse(stored) : []);
  }, []);

  const savePlaylistsToLocal = (playlists) => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(playlists));
  };

  const saveAddedSongToLocal = (song) => {
    const existing = JSON.parse(localStorage.getItem(ADDED_SONGS_KEY)) || [];
    const updated = [song, ...existing.filter(s => s.id !== song.id)].slice(0, 10);
    localStorage.setItem(ADDED_SONGS_KEY, JSON.stringify(updated));
  };

  const handleAddSong = (playlistId) => {
    if (!song?.id) return;

    const updatedPlaylists = playlists.map(pl => {
      if (pl.id === playlistId) {
        return {
          ...pl,
          songs: [...(pl.songs || []), song],
        };
      }
      return pl;
    });

    setPlaylists(updatedPlaylists);
    savePlaylistsToLocal(updatedPlaylists);
    saveAddedSongToLocal(song);
    onSongAdded?.(song);
    alert('Song added to local playlist!');
    onClose();
  };

  // Just close modal (you can customize this)
  const handleAddNewPlaylistClick = () => {
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-content">
          <p className="modal-title">
            Add "<span className="highlight">{song?.name}</span>" to a playlist
          </p>
          <hr className="modal-divider" />

          <div className="modal-card" onClick={handleAddNewPlaylistClick}>
            <div className="modal-card-content">
              <div className="modal-card-thumbnail">
                <div className="modal-card-plus">+</div>
              </div>
              <div className="modal-card-caption">Add new playlist</div>
            </div>
          </div>

          {playlists.length > 0 && playlists.map(pl => (
            <div key={pl.id} className="modal-card" onClick={() => handleAddSong(pl.id)}>
              <div className="modal-card-content">
                <div className="modal-card-thumbnail">
                  <img
                    src={pl.cover_url || 'https://via.placeholder.com/140'}
                    alt={pl.name}
                    className="modal-card-image"
                  />
                </div>
                <div className="modal-card-caption">{pl.name}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="modal-footer">
          <button className="modal-primary" onClick={handleAddNewPlaylistClick}>
            See your playlists
          </button>
          <button className="modal-secondary" onClick={onClose}>
            Close and keep discovering music
          </button>
        </div>
      </div>
    </div>
  );
}

export default PlayList;
