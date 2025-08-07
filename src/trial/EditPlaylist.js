// EditPlaylist.js
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './EditPlaylist.css';

function EditPlaylist() {
  const { id } = useParams();
  const navigate = useNavigate();
  const AUTH_TOKEN = sessionStorage.getItem('AUTH_TOKEN') || '03ee42b46e36d2d77dbf06a93a65347b';

  const [playlist, setPlaylist] = useState(null);
  const [songs, setSongs] = useState([]);
  const [newName, setNewName] = useState('');
  const [description, setDescription] = useState('');

  const [showLoadMore, setShowLoadMore] = useState(false);

  useEffect(() => {
    fetchPlaylist();
    fetchSongs();
  }, [id]);

  const fetchPlaylist = async () => {
    try {
      const res = await fetch(`https://api.hellothematic.com/api/v2/playlists/${id}`, {
        headers: { Authorization: `Bearer ${AUTH_TOKEN}` },
      });
      const data = await res.json();
      setPlaylist(data);
      setNewName(data.name || '');
      setDescription(data.description || '');
    } catch (error) {
      console.error('Error fetching playlist:', error);
    }
  };

  const fetchSongs = async () => {
    try {
      const res = await fetch(`https://api.hellothematic.com/api/v2/playlists/${id}/songs`, {
        headers: { Authorization: `Bearer ${AUTH_TOKEN}` },
      });
      const data = await res.json();
      setSongs(data.items || []);
      setShowLoadMore((data.items || []).length >= 15);
    } catch (error) {
      console.error('Error fetching songs:', error);
    }
  };

  const updatePlaylist = async () => {
    try {
      const res = await fetch(`https://api.hellothematic.com/api/v2/playlists/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
        body: JSON.stringify({ name: newName, description }),
      });
      if (res.ok) {
        alert('Playlist updated successfully!');
        fetchPlaylist();
      } else {
        alert('Failed to update playlist');
      }
    } catch (err) {
      console.error('Update failed', err);
    }
  };

  const removeSong = async (songId) => {
    try {
      const res = await fetch(`https://api.hellothematic.com/api/v2/playlists/${id}/songs`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
        body: JSON.stringify({ song_id: songId }),
      });

      if (res.ok) {
        setSongs((prev) => prev.filter((s) => s.id !== songId));
      } else {
        alert('Failed to remove song');
      }
    } catch (err) {
      console.error('Error removing song:', err);
    }
  };

  return (
    <div className="edit-playlist-wrapper">
      <h2>Edit Playlist</h2>
      <div className="edit-playlist-form">
        <input
          type="text"
          value={newName}
          placeholder="Playlist Name"
          onChange={(e) => setNewName(e.target.value)}
        />
        <textarea
          value={description}
          placeholder="Description"
          onChange={(e) => setDescription(e.target.value)}
        />
        <button className="btn-save" onClick={updatePlaylist}>Save Changes</button>
      </div>

      <h3>Songs in Playlist</h3>
      <div className="song-list">
        {songs.map((song) => (
          <div key={song.id} className="song-card">
            <img src={song.cover_url} alt={song.name} />
            <div className="song-info">
              <p>{song.name}</p>
              <button onClick={() => removeSong(song.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      {showLoadMore && (
        <button className="btn-load-more" onClick={fetchSongs}>Fetch More Songs</button>
      )}

      <button className="btn-back" onClick={() => navigate('/')}>Back to Playlists</button>
    </div>
  );
}

export default EditPlaylist;