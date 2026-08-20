import React from "react";
import "./cssFiles/Hero.css";
import HotelIcon from "./heroSecImg/Hotel Icon.png";
import AttractionsIcon from "./heroSecImg/Attractions Icon.png";
import EatsIcon from "./heroSecImg/Eats Icon.png";
import Commuteicon from "./heroSecImg/Commute icon.png";
import TaxiIcon from "./heroSecImg/Taxi Icon.png";
import Moviesicon from "./heroSecImg/Movies icon.png";
import Navvbar from "./Navvbar";
import SearchSec from "./SearchSec";
import Recent from "./Recent";
import Countries from "./Countries";
import Holiday from "./Holiday";
import PopularStays from "./PopularStays";
import Footer from "./Footer";

function PageNo1({ activeTab = "home", onTabChange }) {
  const tripServices = [
    { icon: HotelIcon, label: "Hotels" },
    { icon: AttractionsIcon, label: "Attractions" },
    { icon: EatsIcon, label: "Eats" },
    { icon: Commuteicon, label: "Commute" },
    { icon: TaxiIcon, label: "Taxi" },
    { icon: Moviesicon, label: "Movies" },
  ];

  return (
    <div className="page-no1-wrapper">
      <Navvbar activeTab={activeTab} onTabChange={onTabChange} />

      <SearchSec />

      <div className="container main-content-body">
        <Recent />

        {/* Trip Preparation Category Cards */}
        <section className="trip-prep-section">
          <h3 className="section-subtitle">PREPARE FOR YOUR TRIP</h3>
          <div className="trip-services-grid">
            {tripServices.map((service, idx) => (
              <div className="service-card" key={idx}>
                <div className="service-icon-wrapper">
                  <img src={service.icon} alt={service.label} />
                </div>
                <span className="service-label">{service.label}</span>
              </div>
            ))}
          </div>
        </section>

        <Countries />
        <Holiday />
        <PopularStays />
      </div>

      <Footer />
    </div>
  );
}

export default PageNo1;