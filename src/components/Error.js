import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Error.css";

const Error = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const query = queryParams.get("query");

  return (
    <div className="error-container">
      <h1>404 - Page Not Found</h1>
      <p>Oops! This feature isn’t live yet. Please check back soon.</p>

      {query && (
        <p className="search-info">
          You searched for: <strong>{query}</strong>
        </p>
      )}

      <button className="back-button" onClick={() => navigate("/")}>
        ← Back to Home
      </button>
    </div>
  );
};

export default Error;
