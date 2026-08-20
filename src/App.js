import React, { useState } from "react";
import PageNo1 from "./component/Project/Page1/PageNo1";
import MainPage from "./component/Project/Page2/MainPage/MainPage";

function App() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="app-main-container">
      {activeTab === "home" && (
        <PageNo1 activeTab={activeTab} onTabChange={setActiveTab} />
      )}
      {activeTab === "flights" && (
        <MainPage activeTab="flights" onTabChange={setActiveTab} />
      )}
      {activeTab === "hotels" && (
        <MainPage activeTab="hotels" onTabChange={setActiveTab} />
      )}
      {activeTab === "offers" && (
        <PageNo1 activeTab={activeTab} onTabChange={setActiveTab} />
      )}

      {/* Floating Quick Tab Switcher */}
      <div className="quick-tab-bar">
        <button
          className={`tab-btn ${activeTab === "home" ? "active" : ""}`}
          onClick={() => setActiveTab("home")}
        >
          ✈️ Explore
        </button>
        <button
          className={`tab-btn ${activeTab === "flights" ? "active" : ""}`}
          onClick={() => setActiveTab("flights")}
        >
          🔍 Flights
        </button>
        <button
          className={`tab-btn ${activeTab === "hotels" ? "active" : ""}`}
          onClick={() => setActiveTab("hotels")}
        >
          🏨 Hotels
        </button>
      </div>
    </div>
  );
}

export default App;
