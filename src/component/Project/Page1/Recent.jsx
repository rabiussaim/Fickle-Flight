import React, { useState } from "react";
import Flighticons from "./recentImg/Flight icons.png"
import "./cssFiles/recent.css"
function Rec(){
  const [recent,myrecent]=useState([
    {
        id:1,
        from:"SIN",
        to:"LAN",
        imag:Flighticons,
        dept:"Depart On:",
        date:"27 sep 2021"
    },
    
    {
      id:1,
      from:"MY",
      to:"DUB",
      imag:Flighticons,
      dept:"Depart On:",
      date:"28 sep 2021"
  }
    // {
    //     id:2,
    //     frm:"MY",
    //     too:"DUB",
        
    // },

  
  ])

    return(
        

        <div className="hi"> 
          
         <div className="searches">RECENT SEARCH </div>
            <div className="recents">
            {recent.map((value)=>{
                return(
                  
                         
         <div className="recents">
     
            <div className="time">          
                  <div className="hlo">

                  <div className="sin">  <p>{value.from}</p></div>
                  <div className="imag">   <img src={value.imag} alt="" /> </div>
                  <div className="sin">  <p>{value.to}</p></div>
                  
                  
                  </div>
                  <div className="dept" ><p>{value.dept}{value.date}</p></div>
                  
                  </div>

                 
                 
                     
    
           
{/* <div className="time">
            <div className="hlo">
                <div className="frm">  <p>{value.from}</p></div>
                 <div className="imag"> <img src={value.imag} alt="" /> </div>  
                 <div className="frm">  <p>{value.to}</p></div> 
                 
             </div> 
             <div className="dept" ><p>{value.dept}{value.date}</p></div>
</div> */}

        </div> 

          
                

                )
            })}
            </div>
            </div>

        
    )
}
export default Rec;