import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './MovieDetail.css';

const MovieDetail = () => {
  const { state: movie } = useLocation();
  const navigate = useNavigate();

  if (!movie) {
    return (
      <div className="detail-page">
        <p className="detail-not-found">Movie not found.</p>
      </div>
    );
  }

  return (
    <div className="detail-page">

      <button className="detail-back-btn" onClick={() => navigate('/dashboard')}>
        ← Back
      </button>

      <div className="detail-card">

        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="detail-poster"
        />

        <div className="detail-info">
          <h1 className="detail-title">{movie.title}</h1>

          <div className="detail-meta">
            <span className="detail-badge">⭐ {movie.vote_average}</span>
            <span className="detail-badge">📅 {movie.release_date}</span>
            <span className="detail-badge">🗳️ {movie.vote_count} votes</span>
            <span className="detail-badge">🌐 {movie.original_language.toUpperCase()}</span>
          </div>

          <p className="detail-overview">{movie.overview}</p>

          <div className="detail-extra">
            <div className="detail-extra-item">
              <span className="detail-extra-label">Popularity</span>
              <span className="detail-extra-value">{movie.popularity.toFixed(1)}</span>
            </div>
            <div className="detail-extra-item">
              <span className="detail-extra-label">Adult</span>
              <span className="detail-extra-value">{movie.adult ? 'Yes' : 'No'}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MovieDetail;