import React, { useContext } from "react";
import { MovieContext } from "../context/MovieContext";
import MovieItem from "./MovieItem";

function MovieList() {
  const { movies } = useContext(MovieContext);

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieItem key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;
