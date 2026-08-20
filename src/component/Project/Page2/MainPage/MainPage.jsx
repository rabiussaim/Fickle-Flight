import React, { useState } from "react";
import "./MainPage.css";
import Navvbar from "../../Page1/Navvbar";
import SearchFlight from "../../Page1/SearchFlights";
import Footer from "../../Page1/Footer";

// Assets
import BannerBack from "./Banner Back.png";
import turkish from "./turkish.png";
import SIA from "./SIA.png";
import japan from "./japan.png";
import ANA from "./ANA.png";
import americaairlines from "./american-airlines.png";
import Flighticon from "./Flight icons.png";
import jahaz from "./jahaz.png";
import classicon from "./Class icon.png";
import lucide_users from "./lucide_users.png";
import shortBanner from "./shortBanner.png";
import filters from "./filters.png";
import ResultsImage from "./Results Image.png";
import Vector from "./Vector.png";
import ResultImg from "./ResultsImg.png";
import ResultsImg3 from "./ResultsImg3.png";
import ResultsImg4 from "./ResultsImg4.png";

function MainPage({ activeTab = "flights", onTabChange }) {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const searchFilters = [
    {
      heading: "Stops",
      stop1: "1 stop",
      stop2: "2 stops",
    },
    {
      heading: "Booking Options",
      stop1: "Book on Fickleflight",
      stop2: "Official Airline Websites",
    },
    {
      heading: "Flight Experience",
      stop1: "No overnight flights",
      stop2: "No long stop-overs",
    },
  ];

  const results = [
    {
      id: 1,
      image: turkish,
      time1: "11:35 PM",
      time2: "4:45 PM",
      sin: "SIN",
      dis: "33H 10M, 1-stop",
      lax: "LAX",
      price: "S$ 723",
      textt: "Turkish Airlines",
    },
    {
      id: 2,
      image: SIA,
      time1: "8:45 PM",
      time2: "7:55 PM",
      sin: "SIN",
      dis: "15H 10M, 2-stop",
      lax: "LAX",
      price: "S$ 900",
      textt: "Singapore Airlines",
    },
    {
      id: 3,
      image: japan,
      time1: "8:20 PM",
      time2: "9:50 PM",
      sin: "SIN",
      dis: "17H 30M, 1-stop",
      lax: "LAX",
      price: "S$ 859",
      textt: "Japan Airlines",
    },
    {
      id: 4,
      image: ANA,
      time1: "6:35 PM",
      time2: "9:50 PM",
      sin: "SIN",
      dis: "19H 15M, 1-stop",
      lax: "LAX",
      price: "S$ 936",
      textt: "ANA",
    },
    {
      id: 5,
      image: americaairlines,
      time1: "8:20 PM",
      time2: "9:50 PM",
      sin: "SIN",
      dis: "17H 30M, 1-stop",
      lax: "LAX",
      price: "S$ 936",
      textt: "American Airlines",
    },
  ];

  const recentlyBooked = [
    {
      id: 1,
      image3: SIA,
      text3: "Singapore Airlines",
      pre: "$1,128",
      text4: "Singapore",
      sin: "SIN",
      lax: "LAX",
      text5: "Los Angeles",
      ClassImg: classicon,
      UserImg: lucide_users,
      text6: "Booked on ",
      pedia: "Expedia",
      time4: "1s Ago!",
    },
    {
      id: 2,
      image3: americaairlines,
      text3: "American Airlines",
      pre: "$1,024",
      text4: "San Francisco",
      sin: "SFO",
      lax: "SIN",
      text5: "Singapore",
      ClassImg: classicon,
      UserImg: lucide_users,
      text6: "Booked on ",
      pedia: "Kayak",
      time4: "2s Ago!",
    },
    {
      id: 3,
      image3: japan,
      text3: "Japan Airlines",
      pre: "$2,996",
      text4: "Phoenix",
      sin: "PHX",
      lax: "DXB",
      text5: "Dubai",
      ClassImg: classicon,
      UserImg: lucide_users,
      text6: "Booked on ",
      pedia: "Skyscanner",
      time4: "3s Ago!",
    },
  ];

  const hotelCards = [
    {
      cardsImg: ResultsImage,
      resultText: "1 king bed standard",
      holidayText: "Holiday Inn Express...",
      resulotRating: "4.7",
      reviewsResult: "(1,136 reviews)",
      cardsPrice: "S$ 286",
      night: "/night",
    },
    {
      cardsImg: ResultImg,
      resultText: "Bed in Quad",
      holidayText: "Freehand Los Angeles",
      resulotRating: "4.2",
      reviewsResult: "(1,941 reviews)",
      cardsPrice: "S$ 198",
      night: "/night",
    },
    {
      cardsImg: ResultsImg3,
      resultText: "1 King, City view",
      holidayText: "The Westin Bonaventure",
      resulotRating: "4.1",
      reviewsResult: "(1,002 reviews)",
      cardsPrice: "S$ 289",
      night: "/night",
    },
    {
      cardsImg: ResultsImg4,
      resultText: "Deluxe King",
      holidayText: "The Ritz-Carlton, LA",
      resulotRating: "4.7",
      reviewsResult: "(1,136 reviews)",
      cardsPrice: "S$ 386",
      night: "/night",
    },
  ];

  const showFlights = activeTab === "flights" || activeTab === "all";
  const showHotels = activeTab === "hotels" || activeTab === "all";

  return (
    <div className="main-page-wrapper">
      <Navvbar activeTab={activeTab} onTabChange={onTabChange} />

      {/* Flight Search & Results Section */}
      {showFlights && (
        <section className="flights-search-page">
          <div className="search-banner-hero">
            <img src={BannerBack} alt="Banner" className="search-banner-img" />
            <div className="banner-overlay">
              <h1 className="banner-heading">Where are you off to?</h1>
            </div>
          </div>

          <div className="search-bar-floating container">
            <SearchFlight />
          </div>

          <div className="results-main-layout container">
            {/* Mobile Filter Toggle Button */}
            <div className="mobile-filter-bar">
              <button
                className="mobile-filter-btn"
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              >
                <img src={filters} alt="Filter" className="filter-icon" />
                <span>{mobileFilterOpen ? "Hide Filters" : "Show Filters"}</span>
              </button>
            </div>

            {/* Sidebar Filters */}
            <aside className={`results-sidebar ${mobileFilterOpen ? "show-mobile" : ""}`}>
              <h3 className="sidebar-title">10 out of 177 Results</h3>
              <hr className="divider" />

              {searchFilters.map((filterGroup, index) => (
                <div className="filter-group" key={index}>
                  <h4 className="filter-group-heading">{filterGroup.heading}</h4>
                  <label className="checkbox-item">
                    <input type="checkbox" />
                    <span>{filterGroup.stop1}</span>
                  </label>
                  <label className="checkbox-item">
                    <input type="checkbox" />
                    <span>{filterGroup.stop2}</span>
                  </label>
                </div>
              ))}

              <hr className="divider" />

              <div className="filter-group">
                <h4 className="filter-group-heading">Airlines</h4>
                <label className="checkbox-item">
                  <input type="checkbox" defaultChecked />
                  <span>Singapore Airlines</span>
                </label>
                <label className="checkbox-item">
                  <input type="checkbox" />
                  <span>Qatar Airways</span>
                </label>
                <label className="checkbox-item">
                  <input type="checkbox" />
                  <span>Turkish Airlines</span>
                </label>
              </div>
            </aside>

            {/* Flight Results Cards */}
            <main className="results-content-area">
              <div className="results-count-bar">Showing 10 of 177 Flight Deals</div>

              <div className="flight-results-list">
                {results.map((flight) => (
                  <div className="flight-deal-card" key={flight.id}>
                    <div className="airline-info-col">
                      <img src={flight.image} alt={flight.textt} className="airline-logo" />
                      <span className="airline-name">{flight.textt}</span>
                    </div>

                    <div className="flight-route-col">
                      <div className="flight-time-block">
                        <span className="flight-time">{flight.time1}</span>
                        <span className="airport-tag">{flight.sin}</span>
                      </div>

                      <div className="flight-duration-block">
                        <img src={Flighticon} alt="Flight route" className="flight-line-icon" />
                        <span className="duration-text">{flight.dis}</span>
                      </div>

                      <div className="flight-time-block">
                        <span className="flight-time">{flight.time2}</span>
                        <span className="airport-tag">{flight.lax}</span>
                      </div>
                    </div>

                    <div className="flight-price-col">
                      <span className="price-amount">{flight.price}</span>
                      <button className="book-flight-btn">Book Now</button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="load-more-wrapper">
                <button className="load-more-btn">Show More Results</button>
              </div>
            </main>

            {/* Recently Booked Sidebar */}
            <aside className="recently-booked-sidebar">
              <h3 className="recent-booked-title">RECENTLY BOOKED</h3>
              <hr className="divider" />

              <div className="recent-booked-list">
                {recentlyBooked.map((item) => (
                  <div className="booked-card" key={item.id}>
                    <div className="booked-card-header">
                      <div className="booked-airline">
                        <img src={item.image3} alt={item.text3} className="booked-airline-logo" />
                        <span className="booked-airline-name">{item.text3}</span>
                      </div>
                      <span className="booked-price">{item.pre}</span>
                    </div>

                    <div className="booked-route-box">
                      <div className="booked-location">
                        <span className="code-large">{item.sin}</span>
                        <span className="city-small">{item.text4}</span>
                      </div>

                      <img src={jahaz} alt="Airplane" className="booked-plane-icon" />

                      <div className="booked-location">
                        <span className="code-large">{item.lax}</span>
                        <span className="city-small">{item.text5}</span>
                      </div>
                    </div>

                    <div className="booked-meta-row">
                      <div className="meta-pill">
                        <img src={item.ClassImg} alt="Class" className="meta-icon" />
                        <span>Economy</span>
                      </div>
                      <div className="meta-pill">
                        <img src={item.UserImg} alt="Passengers" className="meta-icon" />
                        <span>2 Adults</span>
                      </div>
                    </div>

                    <div className="booked-footer-row">
                      <span className="provider-text">
                        {item.text6}
                        <strong className="pedia-name">{item.pedia}</strong>
                      </span>
                      <span className="timestamp-badge">{item.time4}</span>
                    </div>
                  </div>
                ))}
              </div>

              <button className="show-more-booked-btn">Show More Recent</button>
            </aside>
          </div>
        </section>
      )}

      {/* Hotels Search Page */}
      {showHotels && (
        <section className="hotels-page-section">
          <div className="hotels-hero-banner">
            <img src={shortBanner} alt="Hotels Banner" className="hotels-banner-img" />
            <div className="hotels-banner-overlay container">
              <h1 className="hotels-title">Stays in Los Angeles</h1>
              <div className="hotels-filter-pills">
                <button className="filter-pill active">Recommended</button>
                <button className="filter-pill">Price</button>
                <button className="filter-pill">Rating</button>
              </div>
            </div>
          </div>

          <div className="container hotels-content-body">
            <div className="hotels-summary-bar">
              <span className="results-count">200+ RESULTS FOUND</span>
              <div className="filter-trigger">
                <span>Filters</span>
                <img src={filters} alt="Filter" />
              </div>
            </div>

            <div className="hotels-cards-grid">
              {hotelCards.map((hotel, idx) => (
                <div className="hotel-card-item" key={idx}>
                  <div className="hotel-image-col">
                    <img src={hotel.cardsImg} alt={hotel.holidayText} className="hotel-thumb" />
                  </div>

                  <div className="hotel-details-col">
                    <div className="hotel-title-block">
                      <span className="hotel-room-type">{hotel.resultText}</span>
                      <h3 className="hotel-name">{hotel.holidayText}</h3>
                    </div>

                    <div className="hotel-rating-row">
                      <img src={Vector} alt="Star" className="star-icon" />
                      <span className="rating-score">{hotel.resulotRating}</span>
                      <span className="reviews-text">{hotel.reviewsResult}</span>
                    </div>

                    <div className="hotel-price-row">
                      <div className="price-tag">
                        <span className="hotel-amount">{hotel.cardsPrice}</span>
                        <span className="night-unit">{hotel.night}</span>
                      </div>
                      <button className="view-details-btn">View Details</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

export default MainPage;
