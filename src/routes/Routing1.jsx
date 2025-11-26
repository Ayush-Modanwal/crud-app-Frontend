import { createBrowserRouter } from "react-router-dom";
import HomePage from "../pages/HomePage.jsx";
import AboutPage from "../pages/AboutPage.jsx";
import ContactsPage from "../pages/ContactsPage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import SignupPage from "../pages/SignupPage.jsx";
import CreateEmployeePage from "../pages/CreateEmployeePage.jsx";
import AllEmployeePage from "../pages/AllEmployeePage.jsx";
import PrivateRoute from "../privateRoute/PrivateRoute.jsx";
import EditEmpPage from "../pages/EditEmpPage.jsx";

export const myRouter = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/about",
    element: <AboutPage />,
  },
  {
    path: "/contacts",
    element: <ContactsPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignupPage />,
  },
  {
    path: "/create-emp",
    element: (
      <PrivateRoute>
        <CreateEmployeePage />
      </PrivateRoute>
    ),
  },
  {
    path: "/all-emp",
    element: (
      <PrivateRoute>
        <AllEmployeePage />
      </PrivateRoute>
    ),
  },
  {
    path: "/edit-emp/:id", //dynamic rauter
    element : <EditEmpPage/>
  },
]);
