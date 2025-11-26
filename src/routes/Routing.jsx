import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage.jsx";
import AboutPage from "../pages/AboutPage.jsx";
import PrivateRoute from "../privateRoute/PrivateRoute";
import AllEmployeePage from "../pages/AllEmployeePage";
import CreateEmployeePage from "../pages/CreateEmployeePage";
import ContactsPage from "../pages/ContactsPage.jsx";
import EditEmpPage from "../pages/EditEmpPage.jsx";
import SignupPage from "../pages/SignupPage.jsx";
import LoginPage from "../pages/LoginPage.jsx";

const Routing = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />}></Route>
        <Route path="/about" element={<AboutPage />}></Route>
        <Route path="/contacts" element={<ContactsPage />}></Route>
        <Route path="/login" element={<LoginPage />}></Route>
        <Route path="/signup" element={<SignupPage />}></Route>
        <Route
          path="/all-emp"
          element={
            <PrivateRoute>
              <AllEmployeePage />
            </PrivateRoute>
          }
        ></Route>
        <Route
          path="/create-emp"
          element={
            <PrivateRoute>
              <CreateEmployeePage />
            </PrivateRoute>
          }
        ></Route>
        <Route path="/edit-emp/:id" element={<EditEmpPage />}></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Routing;
