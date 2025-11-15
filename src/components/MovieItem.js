import React, { useContext } from "react";
import { MovieContext } from "../context/MovieContext";

function MovieItem({ movie }) {
  const { reserveTicket } = useContext(MovieContext);

  return (
    <div className="movie-item">
      <img src={movie.image?.medium} alt={movie.name} />
      <h3>{movie.name}</h3>
      <p>{movie.genres.join(", ")}</p>
      <small> {movie.rating.average || "Unrated"}</small>
      <button className="reserve-btn" onClick={() => reserveTicket(movie)}>
        Book a ticket
      </button>
    </div>
  );
}

export default MovieItem;
