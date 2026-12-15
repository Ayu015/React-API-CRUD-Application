import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

export default function EditUser() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const { id } = useParams();

  useEffect(() => {
    getUserData();
  }, []);

  const url = "http://localhost:3000/users" + "/" + id;

  const getUserData = async () => {
    let responce = await fetch(url);
    responce = await responce.json();

    setName(responce.name);
    setEmail(responce.email);
    setAge(responce.age);
  };

  const updateUser = async () => {
    let responce = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({ name, age, email }),
    });
    responce =await responce.json();
    if (responce) {
      alert("USer data Updated successfully !!");
      navigate("/")
    }
  };

  return (
    <div className="text-center pt-20">
      <h1>Edit user Deatails</h1>
      <div className=" flex justify-center items-center">
        <div className="border w-100 h-50 text-white content-center">
          <label className="mr-4" htmlFor="name">
            Name:
          </label>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="border"
            id="name"
            type="text "
            placeholder="Enter name"
          />
          <br />
          <br />
          <label className="mr-4" htmlFor="age">
            Age:
          </label>
          <input
            value={age}
            onChange={(event) => setAge(Number(event.target.value))}
            className="border"
            id="age"
            type="number"
            placeholder="Enter Age"
          />
          <br />
          <br />
          <label className="mr-4" htmlFor="email">
            Email:
          </label>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="border"
            id="email"
            type="text"
            placeholder="Enter Email"
          />
          <br />
          <br />
          <button
            onClick={updateUser}
            className="border  border-amber-100 hover:bg-amber-200 hover:text-black"
          >
            Add User
          </button>
        </div>
      </div>
    </div>
  );
}
