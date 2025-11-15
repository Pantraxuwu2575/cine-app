import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showPayment, setShowPayment] = useState(false);

  useEffect(() => {
    axios
      .get("https://api.tvmaze.com/shows")
      .then((res) => setMovies(res.data.slice(0, 10)))
      .catch((err) => console.error(err));
  }, []);

  const reserveTicket = (movie) => {
    setSelectedMovie(movie);
    setShowPayment(true);
  };

  const confirmPayment = (movie, buyer, tickets) => {
    const newReservation = {
      movie: movie.name,
      buyer,
      tickets,
      id: Date.now(),
    };
    setReservations([...reservations, newReservation]);
    setShowPayment(false);
    alert(` Reservation confirmed for ${buyer} (${tickets} tickets).`);
  };

  return (
    <MovieContext.Provider
      value={{
        movies,
        reservations,
        reserveTicket,
        confirmPayment,
        selectedMovie,
        showPayment,
        setShowPayment,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};
