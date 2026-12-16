import { useState } from "react";

export default function UserAdd() {
  const [name, setName] = useState("");
  const [nameErr, setNameErr] = useState("");
  const [age, setAge] = useState("");
  const [ageErr, setageErr] = useState("");
  const [email, setEmail] = useState("");
  const [emailErr, setemailErr] = useState("");

  const createUser = async () => {
    // Name validation
    if (!name.trim()) {
      setNameErr("Name is required");
      return;
    }

    // Age validation
    if (!age) {
      setageErr("Age is required");
      return;
    }

    if (Number(age) < 1 || Number(age) > 100) {
      setageErr("Age must be between 1 and 100");
      return;
    }

    // Email validation
    if (!email.trim()) {
      setemailErr("Email is required");
      return;
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailPattern.test(email)) {
      setemailErr("Please enter a valid email");
      return;
    }

    // If all validations pass
    console.log(name, age, email);

    const url = "http://localhost:3000/users";

    let response = await fetch(url);
    const users = await response.json();

    const maxId = Math.max(0, ...users.map((user) => Number(user.id) || 0));
    const nextId = String(maxId + 1);

    let result = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: nextId,
        name,
        email,
        age,
      }),
    });

    if (result.ok) {
      alert("New user added successfully!");

      setName("");
      setAge("");
      setEmail("");

      setNameErr("");
      setageErr("");
      setemailErr("");
    } else {
      alert("Something went wrong!");
    }
  };

  const handleName = (event) => {
    const value = event.target.value;

    if (value === "") {
      setNameErr("Name is required");
    } else if (value.length < 3) {
      setNameErr("Name must contain at least 3 characters");
    } else if (value.length > 30) {
      setNameErr("Name cannot exceed 30 characters");
    } else if (!/^[a-zA-Z ]+$/.test(value)) {
      setNameErr("Name can contain only alphabets");
    } else {
      setNameErr("");
    }
  };

  const handleAge = (event) => {
    if (!event.target.value) {
      setageErr("Age is required");
    } else if (isNaN(event.target.value)) {
      setageErr("Age must be a number");
    } else if (age < 1 || age > 100) {
      setageErr("Age must be between 1 and 100");
    } else {
      setageErr("");
    }
  };

  const handleEmail = (event) => {
    const value = event.target.value;

    if (value === "") {
      setemailErr("Email is required");
    } else if (
      !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)
    ) {
      setemailErr("Please enter a valid email address");
    } else {
      setemailErr("");
    }
  };

  return (
    <div className="text-center mt-20">
      <h1>ADD New User</h1>
      <div className=" flex justify-center items-center">
        <div className="border w-100 h-50 text-white content-center">
          <label className="mr-4" htmlFor="name">
            Name:
          </label>
          <input
            value={name?name:""}
            onChange={(event) => {
              setName(event.target.value);
              handleName(event);
            }}
            className={
              nameErr ? "border-2 outline-red-300 border-red-500" : "border"
            }
            id="name"
            type="text "
            placeholder="Enter name"
          />{" "}
          <br />
          <span className="text-red-600 text-[10px]">{nameErr && nameErr}</span>
          <br />
          <label className="mr-4" htmlFor="age">
            Age:
          </label>
          <input
            value={age}
            onChange={(event) => {
              setAge(Number(event.target.value));
              handleAge(event);
            }}
            className={
              ageErr
                ? "border-2 outline-red-300 border-red-500 ml-2"
                : "border ml-2"
            }
            id="age"
            type="number"
            placeholder="Enter Age"
          />
          <br />
          <span className="text-red-600 text-[10px]">{ageErr && ageErr}</span>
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
            className={
              emailErr ? "border-2 outline-red-300 border-red-500" : "border"
            }
            id="email"
            type="text"
            placeholder="Enter Email"
          />
          <br />
          <span className="text-red-600 text-[10px]">
            {emailErr && emailErr}
          </span>
          <br />
          <button
            onClick={createUser}
            className={
              nameErr || ageErr || emailErr || !name || !age || !email
                ? ""
                : "border border-amber-100 hover:bg-amber-200 hover:text-black"
            }
            disabled={nameErr || ageErr || !name || !age || !email}
          >
            Add User
          </button>
        </div>
      </div>
    </div>
  );
}
