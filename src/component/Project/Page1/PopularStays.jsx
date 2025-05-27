import React from "react";
import "./cssFiles/Popular.css"
import { useState } from "react";
import arrowright from"./CountriesImg/arrow-right.png"
import Matterhorn from "./PopularImgs/Matterhorn.png"
import Discovery from "./PopularImgs/Discovery.png"
import Arctic from "./PopularImgs/Arctic.png"
import Lake from "./PopularImgs/Lake.png"
import Group from "./PopularImgs/Group.png"
import Vector from "./PopularImgs/Vector.png"
function Stays(){
    const [stay,setstay]=useState([
        {
            id:5,
            image:Matterhorn,
            tex1:"Entire bungalow",
            tex2:"Matterhorn suites",
            tex3:"$575/night",
            image2:Group,
            image3:Vector,
            rate:"4.9",
            reviews:"(60 reviews)",
        },
        {
            id:5,
            image:Discovery,
            tex1:"2-Story beachfront suite",
            tex2:"Discovery Shores",
            tex3:"$360/night",
            image2:Group,
            image3:Vector,
            rate:"4.8",
            reviews:"(116 reviews)",
        },
        {
            id:5,
            image:Arctic,
            tex1:"Single deluxe hut",
            tex2:"  Arctic Hut",
            tex3:"$420/night",
            image2:Group,
            image3:Vector,
            rate:"4.7",
            reviews:"(78 reviews)",
        },
        {
            id:5,
            image:Lake,
            tex1:"Deluc King Room",
            tex2:"Lake Louise Inn",
            tex3:"$244/night",
            image2:Group,
            image3:Vector,
            rate:"4.6",
            reviews:"(63 reviews)",
        },
    ])


    return(  
        <div>
<div className="flex2">
<div className="setBOX">
  <div className="inside">
     Popular Stays
  </div>

  <div className="view">View all stays
  
    <div className="arr">
       <img src={arrowright} alt="" />
    </div>
 
  </div>
  </div>

   </div>

  
<div className="popImage">


{stay.map((value)=>{
return(
    <div className="outdiv">
    
    <div className="fullboxdiv">

          <div className="imgdiv">  
            <img src={value.image} alt="" className="setimgheight">
            </img>
          </div>

                 <div className="textdiv">
                    <div>
                      <div className="tex1">{value.tex1}</div>
                            <div className="hed">{value.tex2}</div>
                      <div > {value.tex3}</div>
                      </div>
                      <div><img src={Group} alt="" /></div>
                </div>
                <div className="rating">
                    <div><img src={Vector} alt="" /></div>
                    <div>{value.rate}</div>
                    <div className="review">{value.reviews}</div>
                </div>
                <div className="detail">
                    <div className="moredetails">MORE DETAILS</div>
                </div>
    </div> 
    </div>
    
)

})}

</div>
</div>

//   {stay.map((value)=>{
//     return(
//         div
//     )
//   })}












    )
}
export default Stays;