import React from "react";
import PalawanImage from "../PalawanImage.png";
import Bali from "../Bali.png";
import BoracayImage from "../BoracayImage.png";
import SwitzerlandImage from "../SwitzerlandImage.png";
import arrowright from "./CountriesImg/arrow-right.png";
import "./cssFiles/Holiday.css";

function Holiday() {
  const holidayPackages = [
    { id: 1, name: "Bali", duration: "4D3N", price: "$899", image: Bali },
    { id: 2, name: "Swiss", duration: "6D5N", price: "$900", image: PalawanImage },
    { id: 3, name: "Boracay", duration: "5D4N", price: "$699", image: BoracayImage },
    { id: 4, name: "Palawan", duration: "4D3N", price: "$789", image: SwitzerlandImage },
  ];

  return (
    <section className="holidays-section">
      <div className="section-header-row">
        <h2 className="section-title">Recommended Holidays</h2>
        <a href="#all-holidays" className="view-all-link">
          <span>View all holidays</span>
          <img src={arrowright} alt="Arrow" className="arrow-icon" />
        </a>
      </div>

      <div className="holidays-grid">
        {holidayPackages.map((pkg) => (
          <div className="holiday-card" key={pkg.id}>
            <div className="holiday-img-container">
              <img src={pkg.image} alt={pkg.name} className="holiday-img" />
              <span className="duration-pill">{pkg.duration}</span>
            </div>
            <div className="holiday-info-box">
              <div className="holiday-text-group">
                <h4 className="holiday-name">{pkg.name}</h4>
                <p className="holiday-tag">Package Tour</p>
              </div>
              <div className="holiday-price-group">
                <span className="holiday-price">{pkg.price}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Holiday;