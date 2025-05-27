import React, { useState } from "react";
import "./cssFiles/searchflights.css"
function Search(){

    return(
       
        <div className="search"> 
        
              <div className="all" >
            
                <div className="box">
                    <fieldset className="box1" > <legend>Departure</legend><input  type="text" placeholder="Singapore (SIN)" />   </fieldset>
                    <fieldset className="box1"> <legend>Arrival</legend> <input type="text" placeholder="Los Angeles (LA)" /> </fieldset>
                    <fieldset className="box1"> <legend>Date</legend>  <input type="date"  className="date" />  </fieldset>

                </div>

                <button className="bu">Search Flights</button>

                </div>
        </div>
      
    )
}
export default Search;