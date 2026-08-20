import React from "react";
import "./cssFiles/countries.css";
import ParisImage from "./CountriesImg/ParisImage.png";
import GreeceImage from "./CountriesImg/GreeceImage.png";
import NorwayImage from "./CountriesImg/NorwayImage.png";
import TuscanyImage from "./CountriesImg/TuscanyImage.png";
import arrowright from "./CountriesImg/arrow-right.png";

function Countries() {
  const destinations = [
    { id: 1, name: "Paris", label: "From", price: "$699", image: ParisImage },
    { id: 2, name: "Greece", label: "From", price: "$1079", image: GreeceImage },
    { id: 3, name: "Norway", label: "From", price: "$699", image: NorwayImage },
    { id: 4, name: "Tuscany", label: "From", price: "$1245", image: TuscanyImage },
  ];

  return (
    <section className="destinations-section">
      <div className="section-header-row">
        <h2 className="section-title">Most Popular Destinations</h2>
        <a href="#all-destinations" className="view-all-link">
          <span>View all destinations</span>
          <img src={arrowright} alt="Arrow" className="arrow-icon" />
        </a>
      </div>

      <div className="destinations-grid">
        {destinations.map((item) => (
          <div className="destination-card" key={item.id}>
            <div className="card-image-wrapper">
              <img src={item.image} alt={item.name} className="destination-img" />
              <div className="card-overlay-gradient"></div>
            </div>
            <div className="card-info-content">
              <h4 className="destination-name">{item.name}</h4>
              <div className="price-tag-badge">
                <span className="from-text">{item.label}</span>
                <span className="price-value">{item.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Countries;