import React, { useState } from "react";
import "./button.css"
import { NavLink, useNavigate } from "react-router-dom";
function Buttons (){
    
    const Nav = useNavigate();
const [myname,setmyname]=useState("saim")

const hlo = () => {
    Nav("/about"),{state:{name:myname}
    }
};

    return(
        <div>
             {/* <li>
                 <NavLink to="/hell">Hell</NavLink>
             </li> */}
             {/* <li>
    
              <NavLink to="/">Home</NavLink>
              </li>
              <li>
                
                <NavLink to="/about">About</NavLink>
                </li>
              </ul> */}
        <button onClick={hlo}> click on button</button>
        </div>
    );
};
export default Buttons;