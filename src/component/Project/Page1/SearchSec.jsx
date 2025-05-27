import React from "react"
import "./cssFiles/searchsec.css"
import back from "../searchFlightsImg/back.png"
import Title from "../searchFlightsImg/Title.png"
// import "./SearchFlights"

function Search(){
    return(
<div className="SearchSec">
        <img className="back" src={back}  alt="Image" />
        <img className="title" src={Title} alt="" />

    <div className=" search">
    
      <div className="flex">
      <p className="para">SEARCH  FLIGHTS</p>

      <div className="option">

    <label htmlFor="">
<input type="radio"  value="Return"  />Return
</label>
 <label htmlFor="">
<input type="radio"  value="One-Way"  />One-Way
</label>

    </div>
      </div>

      </div>
      {/* <div className="all" >

<div className="box">
   <fieldset className="box1" > <legend>Departure</legend><input type="text" placeholder="text" />   </fieldset>
   <fieldset className="box1"> <legend>Arrival</legend> <input type="text" placeholder="text" /> </fieldset>
   <fieldset className="box1"> <legend>Date</legend>  <input type="date" name="" className="date" />  </fieldset>

</div>

<button>Search Flights</button>
</div> */}

</div>


    );
};
export default Search;





