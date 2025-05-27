import React from "react";
import "./cssFiles/Navbar.css"
import mypic from "./navvBarImg/my pic.jpg"
import Fickle from "./navvBarImg/Fickle.png"
import Blue from "./navvBarImg/Blue.png"
function Nav() {
    return (
        <div className="nav">
            <div className="out">
                <div className="fickle">

                    <img src={Fickle} alt="" />
                </div>
                <div className="tag">
                    <a className="hov" href="hi">Explore</a>
                    <a className="hov" href="">Search</a>
                    <a className="hov" href="">Hotels</a>
                    <a className="hov" href="">Offers</a>
                    <img className="pic" src={mypic} alt="" />
                </div>

            </div>

        </div>
    )
}
export default Nav;