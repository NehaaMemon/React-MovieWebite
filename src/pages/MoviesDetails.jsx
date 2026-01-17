import { NavLink, useLoaderData, useNavigate } from "react-router-dom";

export const MoviesDetails = () => {
  const moviedata = useLoaderData();
  const navigate = useNavigate();

  const {
    Title, Poster, Released, Genre, Director, imdbRating, Runtime,
    Writer, Actors, Plot, Language, Country, Awards
  } = moviedata;

  // Time Calculation logic
  const movieTime = Runtime.replace("min", "").trim();
  const hours = Math.floor(movieTime / 60);
  const minutes = movieTime % 60;
  const formatTime = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

  return (
    <section className="movie-details-section">
      <div className="movie-container">
        {/* Left Side: Poster */}
        <div className="movie-poster-box">
          <img src={Poster} alt={Title} />
          <div className="rating-tag">⭐ {imdbRating}</div>
        </div>

        {/* Right Side: Details */}
        <div className="movie-content-box">
          <h1 className="movie-title">{Title}</h1>

          <div className="movie-meta">
            <span>{Released}</span>
            <span className="separator">|</span>
            <span>{formatTime}</span>
            <span className="separator">|</span>
            <span className="genre-tag">{Genre}</span>
          </div>

          <p className="movie-plot">
            {Plot}
          </p>

          <div className="movie-info-grid">
            <div className="info-item">
              <strong>Director:</strong> <span>{Director}</span>
            </div>
            <div className="info-item">
              <strong>Writers:</strong> <span>{Writer}</span>
            </div>
            <div className="info-item">
              <strong>Cast:</strong> <span>{Actors}</span>
            </div>
            <div className="info-item">
              <strong>Language:</strong> <span>{Language}</span>
            </div>
            <div className="info-item">
              <strong>Country:</strong> <span>{Country}</span>
            </div>
            <div className="info-item">
              <strong>Awards:</strong> <span className="awards-text">{Awards}</span>
            </div>
          </div>
            <NavLink to={'/'}>
          <button className="btn back-btn">
            Go Back
          </button>

            </NavLink>
        </div>
      </div>
    </section>
  );
};

export default MoviesDetails;
