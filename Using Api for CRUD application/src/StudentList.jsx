import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router";

export default function StudentList() {

const userData= [
    {
        id:1,
        name:"ayush singh"
    },
    {
        id:2,
        name:"astha singh"
    },
    {
        id:3,
        name:"Rishab singh"
    },
    {
        id:4,
        name:"satyarth jaiswal"
    },
    {
        id:5,
        name:"Rekha gupta"
    },
    {
        id:6,
        name:"Swetang srivastava"
    }
]

  return (
    <div style={{display:"block", width:"900px" , textAlign:"center"}}>

    <h1>User Student List</h1>
    {
      userData.map((item)=>(
        <div key={item.id} style={{display:"flex", width:"900px", padding:"20px", alignItems:"center" , textAlign:"center"}}>
            <h4>{item.id}</h4>
            <h4  style={{marginLeft:"10px"}}><Link to={"/user/students/"+item.id}>{item.name}</Link></h4>
        </div>
      ))  
    }
    
    
    </div>
  )  
}
