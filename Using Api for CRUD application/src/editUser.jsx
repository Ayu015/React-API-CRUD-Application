import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

export default function EditUser() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [nameErr, setNameErr] = useState("");
  const [ageErr, setAgeErr] = useState("");
  const [emailErr, setEmailErr] = useState("");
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
    if (!name.trim()) {
      setNameErr("Name is required");
      return;
    }

    if (name.length < 3 || name.length > 30 || !/^[a-zA-Z ]+$/.test(name)) {
      setNameErr("Please enter a valid name");
      return;
    }

    if (!age) {
      setAgeErr("Age is required");
      return;
    }

    if (Number(age) < 1 || Number(age) > 100) {
      setAgeErr("Age must be between 1 and 100");
      return;
    }

    if (!email.trim()) {
      setEmailErr("Email is required");
      return;
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailPattern.test(email)) {
      setEmailErr("Please enter a valid email");
      return;
    }

    let response = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, age, email }),
    });

    if (response.ok) {
      alert("User data updated successfully!");
      navigate("/");
    } else {
      alert("Something went wrong!");
    }
  };

  const handleName = (event) => {
    const value = event.target.value;

    if (value.trim() === "") {
      setNameErr("Name is required");
    } else if (value.length < 3) {
      setNameErr("Name must contain at least 3 characters");
    } else if (value.length > 30) {
      setNameErr("Name cannot exceed 30 characters");
    } else if (!/^[a-zA-Z ]+$/.test(value)) {
      setNameErr("Only alphabets are allowed");
    } else {
      setNameErr("");
    }
  };

  const handleAge = (event) => {
    const value = event.target.value;

    if (value === "") {
      setAgeErr("Age is required");
    } else if (Number(value) < 1 || Number(value) > 100) {
      setAgeErr("Age must be between 1 and 100");
    } else {
      setAgeErr("");
    }
  };

  const handleEmail = (event) => {
    const value = event.target.value;

    if (value.trim() === "") {
      setEmailErr("Email is required");
    } else if (
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)
    ) {
      setEmailErr("Please enter a valid email");
    } else {
      setEmailErr("");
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
            onChange={(event) => {
              setName(event.target.value);
              handleName(event);
            }}
            className={nameErr ? "border-2 border-red-500" : "border"}
            id="name"
            type="text"
            placeholder="Enter name"
          />

          <br />
          <span className="text-red-500 text-xs">{nameErr}</span>
          <br />

          <label className="mr-4" htmlFor="age">
            Age:
          </label>
          <input
            value={age}
            onChange={(event) => {
              setAge(event.target.value);
              handleAge(event);
            }}
            className={ageErr ? "border-2 border-red-500" : "border"}
            id="age"
            type="number"
            placeholder="Enter Age"
          />

          <br />
          <span className="text-red-500 text-xs">{ageErr}</span>
          <br />

          <label className="mr-4" htmlFor="email">
            Email:
          </label>
          <input
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              handleEmail(event);
            }}
            className={emailErr ? "border-2 border-red-500" : "border"}
            id="email"
            type="email"
            placeholder="Enter Email"
          />

          <br />
          <span className="text-red-500 text-xs">{emailErr}</span>
          <br />

          <button
            onClick={updateUser}
            disabled={
              nameErr ||
              ageErr ||
              emailErr ||
              !name.trim() ||
              !age ||
              !email.trim()
            }
            className={nameErr ||ageErr ||emailErr?"": "border border-amber-100 hover:bg-amber-200 hover:text-black disabled:opacity-50"}
          >
            Update User
          </button>
        </div>
      </div>
    </div>
  );
}
