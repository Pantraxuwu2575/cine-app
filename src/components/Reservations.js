import React, { useContext } from "react";
import { MovieContext } from "../context/MovieContext";

function Reservations() {
  const { reservations } = useContext(MovieContext);

  return (
    <div className="reservations">
      <h2>Reserved tickets: {reservations.length}</h2>

      {reservations.length === 0 ? (
        <p>You haven't booked tickets yet.</p>
      ) : (
        reservations.map((movie, index) => (
          <div key={index} className="reservation-item">
            <strong>{movie.name}</strong>
          </div>
        ))
      )}
    </div>
  );
}

export default Reservations;
