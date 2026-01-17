import { NavLink } from "react-router-dom";

export const Card = ({ CurMov }) => {
  const { imdbID, Poster, Title, Year } = CurMov;
  return (
    <li className="movie-card">
      <div className="card-image">
        <img src={Poster !== "N/A" ? Poster : "https://via.placeholder.com/300x450?text=No+Image" } alt={imdbID} />
      </div>
      <div className="card-info">
        <h3>{Title}</h3>
        <p>Release Year: {Year}</p>
        <NavLink to={`/moviesDetails/${imdbID}`}>
        <button className="add-btn">Read More</button>
        </NavLink>
      </div>
    </li>
  );
};
