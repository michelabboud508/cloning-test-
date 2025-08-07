import React from "react";

const StickyNotification = () => (
  <div className="sticky-notification" id="sticky-notification">
    <a href="Error.html" className="upgrade">
      Unlock Every Song and Unlimited Downloads with Premium ✨ Click to Upgrade!
    </a>
    <button
      className="close-btn"
      onClick={() =>
        document.getElementById("sticky-notification").style.display = "none"
      }
    >
      <span>x</span>
    </button>
  </div>
);

export default StickyNotification;
