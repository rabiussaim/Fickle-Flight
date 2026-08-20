import React from "react";
import "./cssFiles/Popular.css";
import arrowright from "./CountriesImg/arrow-right.png";
import Matterhorn from "./PopularImgs/Matterhorn.png";
import Discovery from "./PopularImgs/Discovery.png";
import Arctic from "./PopularImgs/Arctic.png";
import Lake from "./PopularImgs/Lake.png";
import Vector from "./PopularImgs/Vector.png";

function PopularStays() {
  const stays = [
    {
      id: 1,
      image: Matterhorn,
      type: "Entire bungalow",
      title: "Matterhorn suites",
      price: "$575/night",
      rating: "4.9",
      reviews: "(60 reviews)",
    },
    {
      id: 2,
      image: Discovery,
      type: "2-Story beachfront suite",
      title: "Discovery Shores",
      price: "$360/night",
      rating: "4.8",
      reviews: "(116 reviews)",
    },
    {
      id: 3,
      image: Arctic,
      type: "Single deluxe hut",
      title: "Arctic Hut",
      price: "$420/night",
      rating: "4.7",
      reviews: "(78 reviews)",
    },
    {
      id: 4,
      image: Lake,
      type: "Deluxe King Room",
      title: "Lake Louise Inn",
      price: "$244/night",
      rating: "4.6",
      reviews: "(63 reviews)",
    },
  ];

  return (
    <section className="popular-stays-section">
      <div className="section-header-row">
        <h2 className="section-title">Popular Stays</h2>
        <a href="#all-stays" className="view-all-link">
          <span>View all stays</span>
          <img src={arrowright} alt="Arrow" className="arrow-icon" />
        </a>
      </div>

      <div className="stays-cards-grid">
        {stays.map((item) => (
          <div className="stay-card" key={item.id}>
            <div className="stay-img-container">
              <img src={item.image} alt={item.title} className="stay-img" />
              <button className="favorite-btn" aria-label="Save stay">
                ❤️
              </button>
            </div>

            <div className="stay-card-body">
              <span className="stay-type">{item.type}</span>
              <h4 className="stay-title">{item.title}</h4>
              <div className="stay-price">{item.price}</div>

              <div className="stay-rating-row">
                <img src={Vector} alt="Star rating" className="star-icon" />
                <span className="rating-num">{item.rating}</span>
                <span className="review-count">{item.reviews}</span>
              </div>

              <button className="details-btn">MORE DETAILS</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularStays;