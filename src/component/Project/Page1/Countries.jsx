import React, { useState } from "react";
// import "./Herosec"
import "./cssFiles/countries.css"
import ParisImage from "./CountriesImg/ParisImage.png"
import GreeceImage from "./CountriesImg/GreeceImage.png"
import NorwayImage from "./CountriesImg/NorwayImage.png"
import TuscanyImage from "./CountriesImg/TuscanyImage.png"
import arrowright from"./CountriesImg/arrow-right.png"
function Arr(){
    const[array,setarray]=useState([
        {
        id:1,
        par:"Paris",
        Fro:"From",
        price:"$699",
        image: ParisImage,
        },

        {
            id:1,
            par:"Greece",
            Fro:"From",
            price:"$1079",
            image:GreeceImage,
            },

            {
                id:1,
                par:"Morway",
                Fro:"From",
                price:"$699",
                image:NorwayImage,
                },   


                {
                    id:1,
                    par:"Tuscany",
                    Fro:"From",
                    price:"$1245",
                    image:TuscanyImage,
                    },
                    // {
                    // id:3,
                   
                    // image:arrowright,
                    // },


])
    return(
        
        

      <div className="flex2">
        <div className="setBOX">
          <div className="inside">
             Most Popular Destinations
          </div>
      
          <div className="view">View all destinations
            {/* <div className="arrow"> */}
            <div className="arr">
               <img src={arrowright} alt="" />
            </div>
            {/* </div> */}
          </div>
          </div>

            <div className="setImage">
        {array.map((value)=>{
            return(
                
                <div className="par">
                    
                    <img src={value.image} alt="" className="setImageBox">
                    </img>
                    <div className="setImageBox2">

                        <div className="Cname"><p>{value.par}</p></div>
                       
                       <div className="Cname"> <p>{value.Fro}</p>
                        <h1>{value.price}</h1></div>
                        </div> 
                    
                    
                    </div>
                
              
              
            )
        })}
        </div>
</div>

       

    )
}
export default Arr;