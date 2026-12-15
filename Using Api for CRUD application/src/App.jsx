import StudentData from "./data";
import "./App.css"
import UserAdd from "./addData";
import { NavLink, Route, Routes } from "react-router";
import EditUser from "./editUser";

export default function App(){

    return(

        <div className="h-full">
            <ul className="flex w-{400px} h-7 justify-around list-none text-amber-100" >
                <li >
                    <NavLink to="/">Home</NavLink>
                    
                </li>
                <li >
                    <NavLink to="/add">Update User</NavLink>
                    
                </li>
            </ul>
            

            <Routes >
                <Route path="/" element={<StudentData />} />
                <Route path="/add" element={<UserAdd />} />
                <Route path="/edit/:id" element={<EditUser />} />
            </Routes>
        </div>
    )
}