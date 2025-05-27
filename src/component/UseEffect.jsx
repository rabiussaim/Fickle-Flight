import React, { useEffect } from "react";
import { useState } from "react";
import "../Useeffect.css"
 
function Hloo(){
    const [h,seth]=useState(20)
   const [hi,sethi]=useState(10)
   const [count,setcount]=useState(20)

  useEffect(() => {
    seth(h + 1)},[hi]
  )
  useEffect(() => {
    seth(h - 1)},[count]
  )
  return(
   <div>
    <h1>Count:{h}</h1>
    <button onClick={()=>sethi(h+1)}>+</button>
<button  onClick={()=>setcount(h-1)}>-</button>
</div>
 
)

}

export default Hloo;