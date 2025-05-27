import React from "react";
import Buttons from "./Buttons";
import { useLocation } from "react-router-dom";

function About(){
    const location =useLocation();

    return(
        <div>
            
          
            This is about page.
            {location?}
        </div>
    )
}
export default About;