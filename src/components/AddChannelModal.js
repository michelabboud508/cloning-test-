import React, { useState, useRef, useEffect } from "react";
import "./AddChannelModal.css";

const AddChannelModal = ({ onClose }) => {
  const [channelInput, setChannelInput] = useState("");
  const modalRef = useRef(null);

  // Close when clicking outside the modal
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  return (
    <div className="modal-overlay">
      <div className="modal-box" ref={modalRef}>
        <div className="modal-content">
          <button className="modal-close" onClick={onClose}>×</button>
          <h2>
            Protect your YouTube videos from copyright claims <span>🤖</span>
          </h2>
          <hr />
          <p className="modal-subtitle">Add your channel ID or video link</p>
          <p className="modal-helper">
            See how to find your channel ID{" "}
            <a
              href="https://support.google.com/youtube/answer/3250431"
              target="_blank"
              rel="noopener noreferrer"
            >
              here
            </a>
          </p>
          <input
            type="text"
            value={channelInput}
            onChange={(e) => setChannelInput(e.target.value)}
            placeholder="UCyhT_mKElaMJjFLHwSZFT7Q"
            className="modal-input"
          />
          <button className="modal-save" disabled={!channelInput.trim()}>
            Save →
          </button>
        </div>

        <div className="modal-footer">
          <button className="modal-footer-btn" onClick={onClose}>
            Close and start discovering music
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddChannelModal;
