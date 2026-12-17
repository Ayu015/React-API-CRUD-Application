import { useEffect, useState } from "react";
import { Link } from "react-router";

// Reusable Statistics Card
function StatCard({ title, value, description }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
      <h2 className="text-gray-500 text-sm font-medium">{title}</h2>

      <p className="text-3xl font-bold text-gray-800 mt-3">{value}</p>

      <p className="text-gray-400 text-sm mt-2">{description}</p>
    </div>
  );
}

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const url = "http://localhost:3000/users";

  async function getStudents() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch student data");
      }

      const data = await response.json();

      setStudents(data);

      console.log(data);
    } catch (error) {
      console.error(error);
      setError("Unable to load student data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getStudents();
  }, []);

  const totalStudents = students.length;

  const below18 = students.filter((student) => Number(student.age) < 18).length;
  const above18 = students.filter((student) => Number(student.age) >= 18 && Number(student.age)<100).length;
  
  const totalage= students.reduce((sum,student)=>{
    return sum+Number(student.age);
  },0)

  const avgAge=students.length > 0
  ? (totalage / students.length).toFixed(1)
    : 0;;

  const stats = [
    {
      title: "Total Students",
      value: totalStudents,
      description: "Total registered students",
    },
    {
      title: "Below 18",
      value: below18,
      description: "Students under 18 years",
    },
    {
      title: "18 and Above",
      value: above18,
      description: "Students aged 18 or above",
    },
    {
      title: "Average Age",
      value: avgAge,
      description: "Average student age",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-5 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Dashboard Heading */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-black">
              <p className="text-black">Dashboard</p>
            </h1>

            <p className="text-gray-500 mt-3 ">
              Welcome to your Student Management System.
            </p>
          </div>

          <Link
            to="/add"
            className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            + Add Student
          </Link>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((item, index) => (
            <StatCard
              key={index}
              title={item.title}
              value={item.value}
              description={item.description}
            />
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-gray-400 rounded-xl shadow-sm border border-gray-100 p-6 mt-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Quick Actions
          </h2>

          <p className="text-white pb-3">
            Manage your student records from here.
          </p>

          <Link
            to="/list"
            className="inline-block bg-gray-800 text-white px-5 py-3 rounded-lg hover:bg-gray-700 transition"
          >
            View All Students →
          </Link>
        </div>
      </div>
    </div>
  );
}
