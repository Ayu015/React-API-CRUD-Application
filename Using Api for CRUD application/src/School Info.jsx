import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router";



export default function SchoolInfo() {

  const [userData, setuserData]= useState([])

  useEffect(()=>{
    getUserData();
  },[])

  async function getUserData(){
    const url = "http://localhost:3000/users";
    let responce =await fetch(url);
    responce = await responce.json();
    console.log(responce);
    setuserData(responce);
  }

  return (
    <div>
      <h1>Integrate JSON Server API and loader.</h1>
      {
        userData.map((data, index)=>(
          
            <table key={index} className="flex justify-around border-2 m-0 p-{10px} w-{50px}">
              <tbody className=" ">              
              <tr key={index}>
                <td>{data.id}</td>
                <td>{data.name}</td>
                <td>{data.age}</td>
                <td>{data.email}</td> 
              </tr>
              </tbody>

            </table>
          
        ))
      }
    </div>
  );
}
