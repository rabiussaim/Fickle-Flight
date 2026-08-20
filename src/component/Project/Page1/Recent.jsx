import React from "react";
import Flighticons from "./recentImg/Flight icons.png";
import "./cssFiles/recent.css";

function Recent() {
  const recentSearches = [
    {
      id: 1,
      from: "SIN",
      to: "LAX",
      icon: Flighticons,
      deptText: "Depart On: ",
      date: "27 Sep 2021",
    },
    {
      id: 2,
      from: "MY",
      to: "DUB",
      icon: Flighticons,
      deptText: "Depart On: ",
      date: "28 Sep 2021",
    },
  ];

  return (
    <div className="recent-searches-container">
      <h3 className="section-subtitle">RECENT SEARCHES</h3>
      <div className="recent-cards-grid">
        {recentSearches.map((item) => (
          <div className="recent-card" key={item.id}>
            <div className="route-info-row">
              <span className="airport-code">{item.from}</span>
              <div className="flight-arrow-icon">
                <img src={item.icon} alt="Flight Icon" />
              </div>
              <span className="airport-code">{item.to}</span>
            </div>
            <div className="depart-date-row">
              <span className="depart-label">
                <strong>{item.deptText}</strong>
                {item.date}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Recent;