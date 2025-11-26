import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { api } from "../axios/axiosInstance";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const AllEmployeePage = () => {
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  let navigate = useNavigate();

  const allEmployee = async () => {
    try {
      let res = await api.get("http://localhost:4017/employees");
      setEmployees(res.data);
    } catch (error) {
      toast.error("Failed to load employees");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setTimeout(allEmployee, 1500); // delay for loader animation
  }, []);

  async function handleDelete(id) {
    try {
      if (confirm("Are you sure ?")) {
        let res = await api.delete(`http://localhost:4017/employees/${id}`);

        if (res.status === 200) {
          toast.success("Employee Deleted Successfully ☑️");
          allEmployee();
        }
      }
    } catch (error) {
      toast.error("Failed to Delete ❌");
    }
  }

  return (
    <div>
      <Navbar />

      <section className="p-6">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">All Employees</h1>
          <p className="text-gray-600">Total Employees: {employees.length}</p>
        </header>

        {/* LOADING SKELETON */}
        {isLoading && (
          <div className="animate-pulse space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-10 bg-gray-200 rounded"></div>
            ))}
          </div>
        )}

        {/* TABLE */}
        {!isLoading && (
          <div className="overflow-x-auto mt-5">
            <table className="min-w-full border border-gray-300 rounded-lg shadow-sm">
              <thead className="bg-gray-100 text-gray-700 font-semibold">
                <tr>
                  <th className="px-4 py-2 border">Emp ID</th>
                  <th className="px-4 py-2 border">Name</th>
                  <th className="px-4 py-2 border">Email</th>
                  <th className="px-4 py-2 border">Designation</th>
                  <th className="px-4 py-2 border">Age</th>
                  <th className="px-4 py-2 border">Joining Date</th>
                  <th className="px-4 py-2 border">Actions</th>
                </tr>
              </thead>

              <tbody>
                {employees.map((emp) => (
                  <tr key={emp.id} className="text-center hover:bg-gray-50">
                    <td className="px-4 py-2 border">{emp.empId}</td>
                    <td className="px-4 py-2 border font-medium">
                      {emp.username}
                    </td>
                    <td className="px-4 py-2 border">{emp.email}</td>
                    <td className="px-4 py-2 border">{emp.designation}</td>
                    <td className="px-4 py-2 border">{emp.age}</td>
                    <td className="px-4 py-2 border">{emp.dateOfJoining}</td>

                    <td className="px-4 py-2 border">
                      <div className="flex justify-center gap-3">
                        <Link to={`/edit-emp/${emp.id}`}>
                          <button className="px-4 py-1 rounded bg-amber-400 hover:bg-amber-500 font-semibold shadow">
                            Edit
                          </button>
                        </Link>

                        <button
                          className="px-4 py-1 rounded bg-red-500 hover:bg-red-600 text-white font-semibold shadow"
                          onClick={() => handleDelete(emp.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {employees.length === 0 && (
              <p className="text-center text-gray-600 mt-5">
                No Employees Found
              </p>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default AllEmployeePage;
