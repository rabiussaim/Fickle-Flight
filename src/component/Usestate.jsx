import React, { useEffect } from "react";
import { useState } from "react";
import "../State.css"

function Hlo(){
    const[allNames , setallNames]=useState(["Rabi","Saim","RabiUsSaim"])
    const[age , setage] = useState([19,20,18])
    const[inputvalue , setinputvalue]=useState(" ")
    
   const Add=()=>{
    setallNames([...allNames,inputvalue])
    setinputvalue(" ")
   }

   const remove=(index)=>{
    setallNames(allNames.filter((value,ind) => ind !== index))
    setinputvalue(" ")
   }
  useEffect(()=>{
    setallNames(Name+1) },[]
  })

   return(
    <div>
        <table>
           <tbody>
            <tr>
                <th>Seriel NO</th>
                <th>Name</th>
                <th>Age</th>
                <th>Delete Button</th>
            </tr>
            {allNames.map((value,index)=>{
                return(
                <tr >
                    <td >{index +1}</td>
                    <td >{value}</td>
                    <td >{age[index]}</td>
                    <td ><button onClick={()=>remove(index)}> delete</button></td>
                </tr>
                )
            })}
           </tbody>
        </table>
        Name <br/>
<input type="" value={inputvalue} onChange={(event) => {setinputvalue (event.target.value)}} />
<button onClick={Add} style={{backgroundcolor:"black"}}>Add </button>

    </div>
   )

}
export default Hlo;