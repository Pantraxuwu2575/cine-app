import React, { useContext } from "react";
import Header from "./components/Header";
import MovieList from "./components/MovieList";
import Reservations from "./components/Reservations";
import PaymentForm from "./components/PaymentForm";
import { MovieProvider, MovieContext } from "./context/MovieContext";
import "./App.css";

function MainContent() {
  const { showPayment } = useContext(MovieContext);

  return (
    <div className="App">
      <Header />
      {showPayment ? <PaymentForm /> : <>
        <Reservations />
        <MovieList />
      </>}
    </div>
  );
}

function App() {
  return (
    <MovieProvider>
      <MainContent />
    </MovieProvider>
  );
}

export default App;
