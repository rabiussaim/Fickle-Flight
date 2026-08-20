import React, { useState } from "react";
import "./cssFiles/searchsec.css";
import back from "../searchFlightsImg/back.png";

function SearchSec({ onSearch }) {
  const [tripType, setTripType] = useState("Return");
  const [departure, setDeparture] = useState("Singapore (SIN)");
  const [arrival, setArrival] = useState("Los Angeles (LAX)");
  const [date, setDate] = useState("2026-09-15");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ tripType, departure, arrival, date });
    }
  };

  return (
    <section className="hero-search-section">
      <div className="hero-bg-overlay">
        <img className="hero-bg-img" src={back} alt="Background Banner" />
        <div className="hero-gradient-cover"></div>
      </div>

      <div className="hero-content-container container">
        <div className="hero-text-group">
          <h1 className="hero-main-title">Let's explore & book your next trip</h1>
          <p className="hero-sub-title">Discover top flight deals, luxury stays, and memorable holiday destinations</p>
        </div>

        <div className="hero-search-card">
          <div className="search-header-row">
            <h2 className="search-card-title">SEARCH FLIGHTS</h2>
            <div className="trip-type-options">
              <label className={`radio-label ${tripType === "Return" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="tripType"
                  value="Return"
                  checked={tripType === "Return"}
                  onChange={(e) => setTripType(e.target.value)}
                />
                <span>Return</span>
              </label>
              <label className={`radio-label ${tripType === "One-Way" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="tripType"
                  value="One-Way"
                  checked={tripType === "One-Way"}
                  onChange={(e) => setTripType(e.target.value)}
                />
                <span>One-Way</span>
              </label>
            </div>
          </div>

          <form className="search-form-row" onSubmit={handleSubmit}>
            <div className="form-input-group">
              <label className="input-legend">Departure</label>
              <div className="input-with-icon">
                <span className="input-icon">🛫</span>
                <input
                  type="text"
                  className="search-input"
                  value={departure}
                  onChange={(e) => setDeparture(e.target.value)}
                  placeholder="Departure Airport"
                />
              </div>
            </div>

            <div className="form-input-group">
              <label className="input-legend">Arrival</label>
              <div className="input-with-icon">
                <span className="input-icon">🛬</span>
                <input
                  type="text"
                  className="search-input"
                  value={arrival}
                  onChange={(e) => setArrival(e.target.value)}
                  placeholder="Arrival Airport"
                />
              </div>
            </div>

            <div className="form-input-group">
              <label className="input-legend">Date</label>
              <div className="input-with-icon">
                <span className="input-icon">📅</span>
                <input
                  type="date"
                  className="search-input date-input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="search-submit-btn">
              <span>Search Flights</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default SearchSec;
