import { useState } from "react"



export default function UserAdd(){

    const[name , setName]= useState("");
    const[age , setAge]= useState("");
    const[email , setEmail]= useState("");

    const createUser= async()=>{
        console.log(name, age, email);
        const url="http://localhost:3000/users";
        let responce= await fetch(url,{
           method:"POST",
           headers: {
            "Content-Type": "application/json"
            },
           body:JSON.stringify({name,email,age}) 
        });
        responce= await responce.json();
        if (responce){
             alert("New user added successfully!");
            setName("");
            setAge("");
            setEmail("");
        }else{
            alert("Something went wrong!")
        }
    }

    return(
        <div className="text-center" >
            <h1>ADD New User</h1>
            <div className=" flex justify-center items-center">
            <div className="border w-100 h-50 text-white">
            <label className="mr-4" htmlFor="name" >Name:</label>
            <input value={name} onChange={(event)=>setName(event.target.value)} className="border" id="name" type="text " placeholder="Enter name"/><br /><br />
            <label className="mr-4" htmlFor="age" >Age:</label>
            <input value={age} onChange={(event)=>setAge(Number(event.target.value))} className="border" id="age" type="number" placeholder="Enter Age"/><br /><br />
            <label className="mr-4" htmlFor="email" >Email:</label>
            <input value={email} onChange={(event)=>setEmail(event.target.value)} className="border" id="email" type="text" placeholder="Enter Email"/><br /><br />
            <button onClick={createUser} className="border  border-amber-100 hover:bg-amber-200 hover:text-black">Add User</button>
            </div>
            </div>
        </div>
    )
}