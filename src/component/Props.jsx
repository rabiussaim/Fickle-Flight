import React, { useEffect } from "react";
import { useState } from "react";
import "../props.css";
import axios from "axios";

    
function Hi(){
  const [products,setproducts]=useState([]);

  useEffect(()=>{
    getAllProducts();
  },[])

  const getAllProducts=()=>{
    axios
    .get("https://fakestoreapi.com/products")

    .then((res)=>{
      console.log (res,"res");
      setproducts(res.data);
    })
    .catch((err)=>{
      console.log(err,"err");
    })
  }


//   const [array,setarray]=useState([
//     {
//    serielNumber:2256,
//    id:1,
//    Name:"Saim",
//    Gender:"Male" ,
//   }
//   ,
//   {
//     serielNumber:2219,
//     id:2,
//     Name:"Ayyan",
//     Gender:"Transgender"   
//       }
//       ,
//       {
//         serielNumber:2282,
//         id:3,
//         Name:"Ali",
//         Gender:"Male"   
//           } 
// ]) 
// const[inputvalue,setinputvalue]=useState("   ")

//   const Add=()=>{
//     setarray([...array,inputvalue])
//     setinputvalue("   ")
//   }


  
  
// const[serielNumber,setserielNumber]=useState("")
// const[id,setid]=useState("")
// const[Name,setName]=useState("")
// const[Gender,setGender]=useState("")

// setinputvalue("")

return(

 <div className="pro2">
{products.map((value,index) =>(


         
           

       <li className="imggg" key={index}> 
       <img className="allimg" src={value.image} alt={products.title} /> 
        <p>{value.category}</p>
        <p>{value.description}</p>
        <p>{value.price}</p>
        <p>{value.title}</p>
        </li>

    
       
  
  ))}


  </div>
// </div>
// </div>

//   <div className="Tab">
//     <table >
//       <tbody>
//         <tr className="hlo">
//           <th className="hlo">Id</th>
//           <th>Name</th>
//           <th>Gender</th>
//           <th>Seriel Number</th>
//         </tr>
//        {array.map((value)=>{
//           return(
//             <tr>
//               <td>{value.id}</td>
//               <td>{value.Name}</td>
//               <td>{value.Gender}</td>
//               <td>{value.serielNumber}</td>
//             </tr>
            
//           )
//        })}

// <input type="text" value={inputvalue}  />

// <button onClick={Add} >Add </button>
//       </tbody>
//     </table>
   
/* Name: */
    /* <input  type="file"  onChange={(event) => {setinputvalue (event.target.value)}} /> */




// )

  //   const [login,setlogin]=useState(false)
  //   const Handle=()=>{
  //       setlogin(true)
  //   }
  // return(
  // <div className="di">
    
  //   <div className="h"> </div>
  //   <div className="h">
   
  //      <a href="">Home</a> 
  //      <a href="">  About</a> 
  //      <a href=""> Contact Us</a> 
  //    </div>
  //    <div className="h">  <button>Login</button></div>   

  // </div>

)
  
  
};



export default Hi;
// import React, { useState } from "react";
// function Hi() {
//   const [image, setImage] = useState();
 
  

// return (
//   <div>
//     <input type="file" value={Image}  onChange={(event) => {setImage (event.target.value)}} />
//     {image && <img src={image} alt="preview" width="200" />}
//   </div>
// );
// }

// export default Hi;