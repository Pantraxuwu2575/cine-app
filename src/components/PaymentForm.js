import React, { useContext, useState } from "react";
import { MovieContext } from "../context/MovieContext";
import "./PaymentForm.css";

function PaymentForm() {
  const { selectedMovie, confirmPayment, setShowPayment } = useContext(MovieContext);
  const [buyerName, setBuyerName] = useState("");
  const [tickets, setTickets] = useState(1);
  const [cardNumber, setCardNumber] = useState("");

  if (!selectedMovie) return null;

  const handleCardInput = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 16) setCardNumber(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cardNumber.length !== 16) {
      alert("The card number must have 16 digits.");
      return;
    }
    confirmPayment(selectedMovie, buyerName, tickets);
    setBuyerName("");
    setTickets(1);
    setCardNumber("");
  };

  return (
    <div className="payment-container">
      <h2>Ticket payment {selectedMovie.name}</h2>

      <form onSubmit={handleSubmit} className="payment-form">
        <label>Buyer's Name::</label>
        <input
          type="text"
          placeholder="Your full name"
          value={buyerName}
          onChange={(e) => setBuyerName(e.target.value)}
          required
        />

        <label>Number of tickets:</label>
        <input
          type="number"
          min="1"
          max="10"
          value={tickets}
          onChange={(e) => setTickets(e.target.value)}
          required
        />

        <label>Card number:</label>
        <input
          type="text"
          placeholder="0000 0000 0000 0000"
          value={cardNumber.replace(/(\d{4})(?=\d)/g, "$1 ")}
          onChange={handleCardInput}
          maxLength="19"
          required
        />

        <div className="payment-buttons">
          <button type="submit">Confirm payment</button>
          <button
            type="button"
            className="cancel"
            onClick={() => setShowPayment(false)}
          >
           Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default PaymentForm;
