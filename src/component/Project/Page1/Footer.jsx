import React from "react";
import "./cssFiles/Footer.css"
import Subscribesectionbackground from "./SubscribeImgs/Subscribe section background.png"
function Foot(){
    return(
        <div>
        <div className="footdiv">
       
      <img className="footimg" src={Subscribesectionbackground} alt="" />  

        <div className="subscribe">
               

            <div className="travelform">
           <div className="news"> SUBSCRIBR TO OUR NEWSLETTER</div> 
           <div className="get"> Get Weekly Updates</div>
            </div>
            <div className="mainform">
              
                <div className="text1">  Fil in your details to join party! </div>

                <div className="duo">
          
                 <input className="nam" type="text" placeholder="Your name" />
             
              
                    <input className="name" type="text" placeholder="Email address" />
             
                </div>
                <div>

                </div>

             
                    <button className="sub">SUBMIT</button>
               

            </div>

        </div>
        </div>
        
        <div className="footdiv2">cweeew</div>
        </div>
       
        
        
    )
}
export default Foot;