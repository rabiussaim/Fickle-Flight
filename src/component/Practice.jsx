import React from "react";
import { useState } from "react";
import "../pract.css"

function Counter(){
    const[allNames , setallNames]=useState(["ali", "ayyan","hamid"])
    const[age , setage] = useState([22,43,25])
    const [inputvalue,setinputvalue]=useState(" ")
   
          const Add=()=>{
            setallNames([...allNames,inputvalue])
            setinputvalue(" ")
          }
          // const remove=(index)=>{
          //   setallNames(allNames.filter((val,ind) => ind !== index))

          // }

    // const[Name , setName]=useState([""])
    // const[Age , setAge] = useState([""])
    // const[CNIC , setCNIC] = useState([""])

    // const [inputvalue2,setinputvalue2]=useState("")
    // const [shownumber , setshownumber]=useState(false)

    // const Tog=()=>{
    //   setshownumber (!shownumber)
    // }
    return(
        <div>

            <table>
              <tbody>
                 <tr>
                    <th>Seriel No</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>delete button</th>
                 </tr>
      {allNames.map((value,index)=>{
            return(
                      <tr>
                      <td >{index+1}</td>
                      <td >{value}</td>
                      <td >{age[index]}</td>
                      {/* <td><button class='bt1' onClick={()=>remove(index)}>Delete</button></td> */}
                    
                      </tr>
                    )
    } ) }
                
              </tbody>
            </table>
            Name <br />
<input type=" " value={inputvalue} onChange={(event) => {setinputvalue (event.target.value)}} />

      <button onClick={Add} style={{backgroundColor:"aquamarine"}}>Add</button>
      <br /><br /><br />
<hr />
<br />
<br />
{/* <div className="But">
  { shownumber &&   <p>My Name is {Name} My Age is {Age} My CNIC is {CNIC} </p>}
  { !shownumber &&    <label For="Name"  > Name<input type="text" placeholder="Enter name" value ={Name} onChange={(event)=>{setName(event.target.value)}} /> </label>}
   { !shownumber &&    <label For="age" > Age<input type="Number" placeholder="Enter age" value ={Age} onChange={(event)=>{setAge(event.target.value)}} /> </label> }
    { !shownumber &&  <label For="CNIC" > CNIC<input type="email" placeholder="Enter CNIC" value ={CNIC} onChange={(event)=>{setCNIC(event.target.value)}} /> </label>}
   <button  class="hi"onClick={Tog} > {!shownumber ? "Show" : "Hide"}</button>
   </div> */}
      
        </div>    
  )
 }

  // function Hlo(){
  //   const [Number , setNumber]=useState(["Ali","Ayyan","Rabi"])
  //   const [Age , setAge]=useState([19,18,20])
  //   const [inputvalue,setinputvalue]=useState("")

  //   const Add=()=>{9
  //     setNumber([...Number,inputvalue])
  //     setinputvalue("")
  //   }
  //   return(
  //     <div>
  //       <table>
  //         <tbody>
  //           <tr>
  //             <th> Seriel Number</th>
  //             <th>Name</th>
  //             <th> Age</th>
  //           </tr>
            
  //             { Number.map((value,index) => {    
  //             return( 
  //               <tr>
  //               <td>{index +1}</td>
  //             <td>{value}</td>
  //             <td>{Age}</td>
  //             <td></td>
  //             </tr>
  //               )  })
  //             }
  //         </tbody>
              
  //       </table>
  //     </div>
  //   )
  // }

export default Counter;