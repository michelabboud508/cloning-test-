// src/components/Upgrade.jsx
import React from "react";
import ReactDOM from "react-dom";
import "./upgrade.css";

const Upgrade = ({ onClose }) => {
  return ReactDOM.createPortal(
    <div className="upgrade-overlay">
      <div className="upgrade-modal">
        <button className="upgrade-close" onClick={onClose}>&times;</button>
        <h2>Take your content to the next level <span>🎵</span></h2>

        <div className="billing-toggle">
          <label><input type="radio" name="billing" defaultChecked /> Billed Yearly</label>
          <label><input type="radio" name="billing" /> Billed Monthly</label>
        </div>

        <div className="plans">
          <div className="plan current free">
            <h3>Your Current Plan</h3>
            <h2>Free</h2>
            <p>$0 per month</p>
            <ul>
              <li>✔ Limited song & SFX access</li>
              <li>✔ Safe YouTube & social media</li>
              <li>✔ Limited downloads per month</li>
              <li>✔ 2 Personal Playlists</li>
              <li>✔ Access to our community Discord</li>
            </ul>
          </div>

          <div className="plan premium">
            <div className="badge">Most Popular</div>
            <h3>Premium</h3>
            <h2>$8.99</h2>
            <p>per month</p>
            <ul>
              <li>✔ Access to all songs</li>
              <li>✔ Unlimited Downloads</li>
              <li>✔ Safe for podcasts</li>
              <li>✔ Unlimited Personal Playlists</li>
              <li>✔ 100s of Curated Song Collections</li>
            </ul>
            <button>Choose Plan</button>
          </div>

          <div className="plan pro">
            <h3>Pro</h3>
            <h2>$24.99</h2>
            <p>per month</p>
            <ul>
              <li>✔ Everything in Premium</li>
              <li>✔ Unlimited YouTube Channels</li>
              <li>✔ High Quality & Instrumental Versions</li>
              <li>✔ Early access to new song drops</li>
              <li>✔ Invite team members</li>
            </ul>
            <button>Choose Plan</button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Upgrade;
