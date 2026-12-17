import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useNavigate,
} from "react-router";

export default function StudentData() {
  const [userData, setuserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const[error, setError]=useState("");
  const navigate = useNavigate();
  const url = "http://localhost:3000/users";

  useEffect(() => {
    setLoading(true);
    getUserData();
    setLoading(false);
  }, []);

  async function getUserData() {
    let responce = await fetch(url);
    responce = await responce.json();
    console.log(responce);
    setuserData(responce);
    setLoading(false);
  }

  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?",
    );

    if (!confirmDelete) return;

    let responce = await fetch(url + "/" + id, {
      method: "DELETE",
    });
    responce = await responce.json();
    if (responce) {
      alert("Record Deleted !!");
      getUserData();
    }
  };

  const updateUser = async (id) => {
    navigate("/edit/" + id);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <div className="font-bold text-3xl  mb-6">
          <b>
            <u className="text-shadow-black">Student Data List</u>
          </b>
        </div>
        
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="border border-gray-300 px-6 py-3 text-left">
                  ID
                </th>
                <th className="border border-gray-300 px-6 py-3 text-left">
                  Name
                </th>
                <th className="border border-gray-300 px-6 py-3 text-left">
                  Age
                </th>
                <th className="border border-gray-300 px-6 py-3 text-left">
                  Email
                </th>
                <th className="border border-gray-300 px-6 py-3 text-center">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {userData.map((data) => (
                <tr
                  key={data.id}
                  className="hover:bg-blue-50 transition duration-200 even:bg-gray-100"
                >
                  <td className="border border-gray-300 px-6 py-3">
                    {data.id}
                  </td>

                  <td className="border border-gray-300 px-6 py-3 font-medium text-gray-800">
                    {data.name}
                  </td>

                  <td className="border border-gray-300 px-6 py-3">
                    {data.age}
                  </td>

                  <td className="border border-gray-300 px-6 py-3 text-gray-600">
                    {data.email}
                  </td>
                  <td className="border border-gray-300 px-6 py-3 text-gray-600">
                    <button
                      onClick={() => deleteUser(data.id)}
                      className="border m-1 rounded-md bg-red-300 text-blue-800 w-25 hover:bg-red-500 hover:cursor-pointer"
                    >
                      Delete
                    </button>{" "}
                    <br />
                    <button
                      onClick={() => updateUser(data.id)}
                      className="border rounded-md bg-red-300 text-blue-800 w-25 hover:bg-red-500 hover:cursor-pointer"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
