import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from './authslice';
import './Dashboard.css';

const Dashboard = () => {
  const [movies, setMovies] = useState([]);
  const [showProfile, setShowProfile] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const currentUser = useSelector(
    (state) => state.authentication.currentUser
  );

  useEffect(() => {
    fetch(
      'https://api.themoviedb.org/3/movie/popular?api_key=d4ba99af6d84b94c78b14ebbb2e75b0f'
    )
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results);
      });
  }, []);

  function handleLogout() {
    dispatch(logout());
    navigate('/');
  }

  return (
    <div className="dashboard-page">

      <nav className="navbar">
        <h1 className="logo">Pikashow</h1>

        <div className="profile-section">
          <div
            className="profile-circle"
            onClick={() => setShowProfile(!showProfile)}
          >
            {currentUser?.username?.charAt(0).toUpperCase()}
          </div>

          {showProfile && (
            <div className="profile-box">
              <h3>{currentUser?.username}</h3>
              <p>{currentUser?.email}</p>

              <button onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      <h1 className="dashboard-title">Popular Movies</h1>

      <div className="dashboard-grid">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="dashboard-card"
            onClick={() =>
              navigate(`/movie/${movie.id}`, {
                state: movie,
              })
            }
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="dashboard-poster"
            />

            <div className="dashboard-card-info">
              <h2 className="dashboard-movie-title">
                {movie.title}
              </h2>

              <p className="dashboard-rating">
                 {movie.vote_average}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;