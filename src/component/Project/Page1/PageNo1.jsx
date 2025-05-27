import React from "react";
import "./cssFiles/Hero.css"
import "./Countries"
import HotelIcon from "./heroSecImg/Hotel Icon.png"
import AttractionsIcon from "./heroSecImg/Attractions Icon.png"
import EatsIcon from "./heroSecImg/Eats Icon.png"
import Commuteicon from "./heroSecImg/Commute icon.png"
import TaxiIcon from "./heroSecImg/Taxi Icon.png"
import Moviesicon from "./heroSecImg/Movies icon.png"
import Navvbar from "./Navvbar"
import SearchSec from"./SearchSec"
import SearchFlight from "./SearchFlights"
import Recent from "./Recent"
import Countries from "./Countries"
import Holiday from "./Holiday"
import PopularStays from "./PopularStays"
import Footer from "./Footer"
function hero(){

     return(
    
      <div>
          {/* <div className="homeDiv"><h1>Home Page</h1></div>
          <hr /> */}
<Navvbar/>
<SearchSec/>
<SearchFlight/>
<Recent/>
<div className="hloo">

    <div className="main">
    <div>
    <p className="prepare">PREPARE FOR YOUR TRIP</p>
    </div>


<div className="image">
    <div className="images"  >
      
      <img src={HotelIcon}  alt="" />
      <img src={AttractionsIcon} alt="" />
      <img src={EatsIcon} alt="" />
      <img src={Commuteicon} alt="" />
      <img src={TaxiIcon} alt="" />
      <img src={Moviesicon} alt="" />
    </div>

<div className="hotelDiv">
    <div className="text">Hotels</div>
    <div className="text">Attraction</div>
    <div  className="textEats">Eats</div>
    <div className="text">Commute</div>
    <div className="textEats">Taxi</div>
    <div className="text">Movies</div>
    </div>

    </div>
    </div>

     
        </div>
        <Countries/>
        <Holiday/>
        <PopularStays/>
        <Footer/>
        </div>
        
      









































       
     )

}
export default hero;