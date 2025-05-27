import React from "react";
import Buttons from "./Buttons";
import Home from "./Home";
import About from "./About";
import { BrowserRouter,Route,Routes } from "react-router-dom";


function Rout(){
    return(
        <BrowserRouter>
        <Buttons />
        <Routes>

         {/* <Route path="/hell" element={<Home />} />  */}
         <Route path="/" element={<Home />} /> 
         <Route path="/about" element={<About />}  /> 

       </Routes>
        
        </BrowserRouter>
       
    );
};
export default Rout;