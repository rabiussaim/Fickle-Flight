import React, { useState } from "react";
import "./cssFiles/searchflights.css";

function SearchFlights({ onSearch }) {
  const [departure, setDeparture] = useState("Singapore (SIN)");
  const [arrival, setArrival] = useState("Los Angeles (LAX)");
  const [date, setDate] = useState("2026-09-15");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ departure, arrival, date });
    }
  };

  return (
    <div className="search-flights-wrapper">
      <form className="search-flights-form" onSubmit={handleSubmit}>
        <div className="search-field">
          <label className="search-label">Departure</label>
          <input
            type="text"
            className="field-input"
            value={departure}
            onChange={(e) => setDeparture(e.target.value)}
            placeholder="From where?"
          />
        </div>

        <div className="search-field">
          <label className="search-label">Arrival</label>
          <input
            type="text"
            className="field-input"
            value={arrival}
            onChange={(e) => setArrival(e.target.value)}
            placeholder="To where?"
          />
        </div>

        <div className="search-field">
          <label className="search-label">Date</label>
          <input
            type="date"
            className="field-input"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <button type="submit" className="search-btn">
          Search Flights
        </button>
      </form>
    </div>
  );
}

export default SearchFlights;