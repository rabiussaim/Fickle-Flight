import React, { useState } from "react";
import PalawanImage from "../PalawanImage.png"
import Bali from "../Bali.png"
import BoracayImage from "../BoracayImage.png"
import SwitzerlandImage from "../SwitzerlandImage.png"
import arrowright from"./CountriesImg/arrow-right.png"
import "./cssFiles/Holiday.css"

function Arr2(){
    const[array,setarray]=useState([
        {
        id:1,
        con:"Bali",
        cod:"4D3N",
        pri:"$899",
        image: Bali,
        },

        {
            id:1,
            con:"Swiss",
            cod:"6D5N",
            pri:"$900",
            image:PalawanImage,
            },

            {
                id:1,
                 con:"Boracya",
                cod:"5D4N",
                 pri:"$699",
                image:BoracayImage,
                },   


                {
                    id:1,
                    con:"Palawan",
                    cod:"4D3N",
                    pri:"$789",
                    image:SwitzerlandImage,
                    },

                ])
return(
        
    

<div className="flex2">
<div className="setBOX">
  <div className="inside">
     Recommended Holidays
  </div>

  <div className="view">View all holidays
  
    <div className="arr">
       <img src={arrowright} alt="" />
    </div>
 
  </div>
  </div>

    <div className="setImage2">
{array.map((value)=>{
    return(
        
        <div className="setdivheight">

          {/* <div className="setimgheight2">   */}
            <img src={value.image} alt="" className="setimgheight">
            </img>
          {/* </div> */}

                 <div className="outbox" >
                  <div className="setinner2">
                      <div ><div>{value.con}</div>
                            <div  style={{color:"#8E8E94"}}>{value.cod}</div></div>
                      <div className="pricee" > <h2>{value.pri}</h2></div>
                </div>
                </div>
    </div> 
                    
            
    )
})}
</div>
</div>



)
}
export default Arr2;