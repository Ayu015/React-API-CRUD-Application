import { BrowserRouter, Routes, Route, Link, NavLink, useParams } from "react-router";

export default function UserDetails() {

    const paramsData= useParams();

  return (
    <div style={{}}>

    <h1>User Details Page</h1>
    <h2>userId :{paramsData.id}</h2>
    <h3><Link></Link></h3>
    
    </div>
  )  
}
