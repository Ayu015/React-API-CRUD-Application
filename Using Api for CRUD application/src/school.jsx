import { BrowserRouter, Routes, Route, Link, NavLink, Outlet } from "react-router";
import StudentList from "./StudentList";

export default function User() {
  return (
    <div>
      <h1 style={{ color: "greenyellow", fontSize: "40px", padding: "20px" }}>
        This is School page (nested Routing )
      </h1>
      <div style={{display:"flex", justifyContent:"space-evenly" , width:"600px", marginLeft:"150px"}}>
        <NavLink to="students" style={{textDecoration:"none", fontSize:"20px"}}>
          Students List
        </NavLink>
        <NavLink to="schoolInfo" style={{textDecoration:"none", fontSize:"20px"}}>School Info</NavLink>
        <NavLink to="Department" style={{textDecoration:"none", fontSize:"20px"}}>Departments</NavLink> 
      </div>
      <div style={{width: "100%", overflowX: "auto", marginTop: "25px" }}>
      <Outlet />
      </div>
    </div>
  );
}
