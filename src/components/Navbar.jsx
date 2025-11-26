import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaPowerOff } from "react-icons/fa";
import toast from "react-hot-toast";

const Navbar = () => {
  const { pathname } = useLocation();
  let navigate = useNavigate();

  let token = sessionStorage.getItem("accesstoken");
  console.log(token);
  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      sessionStorage.removeItem("accesstoken");
      navigate("/login");
      toast.success("Logged out successfully");
    }
  };

  return (
    <>
      <header className="h-20 w-full px-2 shadow-xl flex items-center justify-between">
        <div className="font-bold text-xl md:text-2xl">Crud-App</div>
        {pathname === "/login" || pathname === "/signup" ? null : (
          <>
            <nav className="hidden md:flex gap-8 font-semibold">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/contacts">Contacts</Link>
            </nav>
          </>
        )}
        <div className="flex gap-1 md:gap-8 font-semibold">
          {token ? (
            <>
              <Link to="/create-emp">
                <button className="px-4 font-semibold">Create Employee</button>
              </Link>
              <Link to="/all-emp">
                <button className="px-4 font-semibold">All Employees</button>
              </Link>

              <button
                className="text-white bg-red-400 p-2 rounded-full hover:bg-red-600"
                onClick={handleLogout}
              >
                <FaPowerOff />
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="cursor-pointer border rounded px-3 py-1 md:px-6 md:py-2 text-blue-600 border-blue-600">
                  Login
                </button>
              </Link>
              <Link to="/signup">
                <button className="cursor-pointer border rounded px-3 py-1 md:px-6 md:py-2 ms-2 bg-blue-600 text-white">
                  SignUp
                </button>
              </Link>
            </>
          )}
        </div>
      </header>
    </>
  );
};

export default Navbar;
