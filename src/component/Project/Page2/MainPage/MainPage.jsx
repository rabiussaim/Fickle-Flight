import React, { useState } from "react";
import "./MainPage.css";
import Navvbar from "../../Page1/Navvbar"
import BannerBack from "./Banner Back.png"
import turkish from "./turkish.png"
import SearchFlight from "../../Page1/SearchFlights"
import Flighticon from "./Flight icons.png"
import SIA from "./SIA.png"
import japan from "./japan.png"
import ANA from "./ANA.png"
import americaairlines from "./american-airlines.png"
import jahaz from "./jahaz.png"
import classicon from "./Class icon.png"
import lucide_users from "./lucide_users.png"
import Footer from "../../Page1/Footer"
import shortBanner from "./shortBanner.png"
import filters from "./filters.png"
import ResultsImage from "./Results Image.png"
import Vector from "./Vector.png"
import Group from "../../Page1/PopularImgs/Group.png"
import ResultImg from "./ResultsImg.png"
import ResultsImg3 from "./ResultsImg3.png"
import ResultsImg4 from "./ResultsImg4.png"
function Main() {
    const [searchh, setsearchh] = useState([
        {
            heading: "Stops",
            stop1: "1 stop",
            stop2: "2 stop",

        },

        {
            heading: "Booking Options",
            stop1: "Book on Fickleflight",
            stop2: "Official Airline Websites",

        },

        {
            heading: "Flight Experience",
            stop1: "No overnight flights",
            stop2: "No long stop-overs",

        }
    ])
    const [results, setresults] = useState([
        {
            id: 1,
            image: turkish,
            time1: "11:35PM",
            image2: Flighticon,
            time2: "4:45PM",
            sin: "SIN",
            dis: "33H 10M,1-stop",
            lax: "LAX",
            price: "S$ 723",
            textt: "Turkish Airlines"
        },

        {
            id: 1,
            image: SIA,
            time1: "8:45PM",
            image2: Flighticon,
            time2: "7:55PM",
            sin: "SIN",
            dis: "15H 10M,2-stop",
            lax: "LAX",
            price: "S$ 900",
            textt: "Singapore Airlines"
        },

        {
            id: 1,
            image: japan,
            time1: "8:20PM",
            image2: Flighticon,
            time2: "9:50PM",
            sin: "SIN",
            dis: "17H 30M,1-stop",
            lax: "LAX",
            price: "S$ 859",
            textt: "Japan Airlines"
        },

        {
            id: 1,
            image: ANA,
            time1: "6:35PM",
            image2: Flighticon,
            time2: "9:50PM",
            sin: "SIN",
            dis: "19H 15M,1-stop",
            lax: "LAX",
            price: "S$ 936",
            textt: "ANA"
        },

        {
            id: 1,
            image: americaairlines,
            time1: "8:20PM",
            image2: Flighticon,
            time2: "9:50PM",
            sin: "SIN",
            dis: "17H 30M,1-stop",
            lax: "LAX",
            price: "S$ 936",
            textt: "American Airlines"
        },

        {
            id: 1,
            image: turkish,
            time1: "11:35PM",
            image2: Flighticon,
            time2: "4:45PM",
            sin: "SIN",
            dis: "33H 10M,1-stop",
            lax: "LAX",
            price: "S$ 674",
            textt: "Turkish Airlines"
        },

        {
            id: 1,
            image: japan,
            time1: "10:25PM",
            image2: Flighticon,
            time2: "9:10PM",
            sin: "SIN",
            dis: "26H 45M,1-stop",
            lax: "LAX",
            price: "S$ 859",
            textt: "Japan Airlines"
        },


    ])
    const [third, setthird] = useState([
        {
            image3: SIA,
            text3: "Singapore Airlines",
            pre: "$1128",
            text4: "Singhapur",
            sin: "SIN",
            jahazImg: jahaz,
            lax: "LAX",
            text5: "Los Angles",
            ClassImg: classicon,
            UserImg: lucide_users,
            text6: "Booked on ",
            pedia: "Expedia",
            time4: "1s Ago!"
        },
        {
            image3: americaairlines,
            text3: "American Airlines",
            pre: "$1024",
            text4: "SanFrancisco",
            sin: "SFO",
            jahazImg: jahaz,
            lax: "SIN",
            text5: " SingaPore",
            ClassImg: classicon,
            UserImg: lucide_users,
            text6: "Booked on ",
            pedia: "Kayak",
            time4: "2s Ago!"
        },
        {
            image3: japan,
            text3: "Japan Airlines",
            pre: "$2996",
            text4: "Phoenix",
            sin: "PHX",
            jahazImg: jahaz,
            lax: "DXB",
            text5: "Dubai",
            ClassImg: classicon,
            UserImg: lucide_users,
            text6: "Booked on ",
            pedia: "skyscanne",
            time4: "3s Ago!"
        },
    ])

    const [cards, setcards] = useState([
        {
            cardsImg: ResultsImage,
            resultText: "1 king bed standard",
            holidayText: "Holiday Inn Expre...",
            vectorImg: Vector,
            resulotRating: "4.7",
            reviewsResult: "(1,136 reviews)",
            videoImg: Group,
            cardsPrice: "$S 286",
            night: "/night",
        },
        {
            cardsImg: ResultImg,
            resultText: "Bed in Quad",
            holidayText: "Freehand Los Angeles",
            vectorImg: Vector,
            resulotRating: "4.2",
            reviewsResult: "(1,941 reviews)",
            cardsPrice: "$S 198",
            night: "/night",
        },
        {
            cardsImg: ResultsImg3,
            resultText: "1 King, City view",
            holidayText: "The Westin Bonavent...",
            vectorImg: Vector,
            resulotRating: "4.1",
            reviewsResult: "(1,002 reviews)",
            // videoImg:Group,
            cardsPrice: "$S 289",
            night: "/night",
        },
        {
            cardsImg: ResultsImg4,
            resultText: "Deluxe King",
            holidayText: "The Ritz-Carlton, L...",
            vectorImg: Vector,
            resulotRating: "4.7",
            reviewsResult: "(1,136 reviews)",
            videoImg: Group,
            cardsPrice: "$S 286",
            night: "/night",
        },


    ])

    return (
        <div className="Navv">
            <hr />
             <div className="homeDiv"><h2>Results Page</h2></div>
            <hr />

            <Navvbar />

            <div className="BannerImg">
                <div><img className="Banner" src={BannerBack} alt="" /></div>
                <div className="bannertext"> Where are you off too?</div>
            </div>

            <div className="flig">

                < SearchFlight />

            </div>



            <div className="searchdiv">

                <div className="stops">
                    <div className="stopText"> 10 out of 177 Results</div>
                    <hr />
                    {searchh.map((value) => {
                        return (
                            <div>
                                <div className="headingDiv">
                                    <div className="headText">{value.heading}</div>
                                    <div className="checkDiv">
                                        <input type="checkbox" />
                                        <div className="stop1">
                                            {value.stop1}
                                        </div>

                                    </div>
                                    <div className="checkDiv">
                                        <input type="checkbox" />
                                        <div className="stop1">
                                            {value.stop2}
                                        </div>
                                    </div>
                                </div>


                            </div>

                        )
                    })}
                    <hr />
                    <div className="headTextt">
                        <div className="headText">
                            Airlines
                        </div>
                        <div className="checkDiv">
                            <input type="checkbox" />
                            <div className="stop1">
                                Singapore Airlines
                            </div>
                        </div>
                        <div className="checkDiv">
                            <input type="checkbox" />
                            <div className="stop1">
                                Qatar Airways
                            </div>
                        </div>
                    </div>

                </div>

                <div className="results" >
                    10 out of 177 Results

                    {results.map((value) => {
                        return (

                            <div className="flightcard">

                                <div className="turkishmain">
                                    <div className="space">
                                        <div className="imagss">
                                            <div className="mainImg"> <img src={value.image} alt="" /> </div>
                                            <div className="textt" >{value.textt}</div>
                                        </div>

                                        <div className="times">
                                            <div>
                                                <div className="tiee">{value.time1} </div>
                                                <div className="sin">{value.sin}</div>
                                            </div>
                                            <div>
                                                <div><img src={Flighticon} alt="" /></div>
                                                <div className="dis"> {value.dis}</div>
                                            </div>
                                            <div>
                                                <div className="tiee">{value.time2}</div>
                                                <div className="sin">{value.lax}</div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="prie">
                                        {value.price}

                                    </div>
                                </div>

                            </div>

                        )
                    })}
                    <div ><button className="moreResults">Show more results</button></div>

                </div>

                <div className="recentbook">
                    <div className="booked">RECENTLY BOOKED</div>
                    <hr />
                    {third.map((value) => {
                        return (
                            <div>

                                <div className="singa">

                                    <div>
                                        <div className="siaMain" >
                                            <div className="sia">
                                                <img className="siaImg" src={value.image3} alt="" />
                                                <div className="countryDib">{value.text3}</div>
                                            </div>
                                            <div className="finalPrice">{value.pre}</div>
                                        </div>

                                    </div>
                                    <div className="locations">
                                        <div className="locate">
                                            <div className="departure">
                                                <div className="sin2">{value.sin}</div>
                                                <div className="text4">{value.text4}</div>
                                            </div>

                                            <div className="depar">
                                                <img src={jahaz} alt="" />
                                            </div>
                                            <div className="departure">
                                                <div className="sin2">{value.lax}</div>
                                                <div className="text4">{value.text5}</div>

                                            </div>
                                        </div>
                                    </div>
                                    <div className="detailsDiv">
                                        <div className="userDiv">
                                            <div><img src={value.ClassImg} alt="" /></div>
                                            <div className="economy">Economy</div>
                                        </div>
                                        <div className="userDiv">
                                            <img src={value.UserImg} alt="" />
                                            <div className="economy">2 Adults</div>


                                        </div>
                                    </div>
                                    <hr />
                                    <div className="providerDiv">
                                        <div className=" provider">
                                            <div className="bookedDiv">{value.text6}</div>
                                            <div className="pedia">{value.pedia}</div>
                                        </div>
                                        <div className="secDiv" >{value.time4}</div>

                                    </div>


                                </div>
                            </div>


                        )
                    })}
                    <div className="showMore"> show more</div>
                </div>




            </div>

            <Footer />
            <div className="marg">

            </div>
            <hr />
             <div className="homeDiv"><h2>Hotels Page</h2></div>
            <hr />
            <div>
                <Navvbar />
                <div>
                    <img className="shortImg" src={shortBanner} alt="" />
                    <div className="stayText">Stays in Los Angeles</div>
                    <div className="recButton">
                        <button className="recommend">Recommended</button>
                        <button className="sameBut">Price</button>
                        <button className="sameBut">Rating</button>
                    </div>
                </div>

                <div className="summary">
                    <div className="resultsText">200+ RESULTS</div>
                    <div className="filterDiv">
                        <div className="filterText">Filters</div>
                        <div><img src={filters} alt="" /></div>
                    </div>
                </div>
                <div className="sectionDiv">
                    <div className="cardsDiv">
                        {cards.map((value) => {
                            return (
                                <div className="innerCards">
                                    <div >
                                        <img className=" cardImg" src={value.cardsImg} alt="" />
                                    </div>
                                    <div className="resultDetail">
                                        <div className="resultTitle">
                                            <div className="resDiv">
                                                <p className="resultText">{value.resultText}</p>
                                                <p className="holText">{value.holidayText}</p>
                                            </div>
                                            <div><img className="videoImg" src={value.videoImg} alt="" /></div>
                                        </div>
                                        <div className="stars">
                                            <div><img src={value.vectorImg} alt="" /></div>
                                            <div>{value.resulotRating}</div>
                                            <div className="reviewDiv">{value.reviewsResult}</div>
                                        </div>
                                       <div> 
                                        <div className="ctaDiv">
                                            <div className="cardDiv">{value.cardsPrice}</div>
                                            <div className="nightText">{value.night}</div>
                                            

                                        </div>
                                        <div><button className="detailsBut">View Details</button></div>
                                       </div> 
                                    </div>


                                </div>

                            )
                        })}

                    </div>


                </div>
                <Footer/>
            </div>

        </div>

    )
}
export default Main;
