import React from "react";
import Navbar from "./components/Navbar";
import { RouterProvider } from "react-router-dom";
import { myRouter } from "./routes/Routing1";
import { Toaster } from "react-hot-toast";
import Routing from "./routes/Routing";

const App = () => {
  return (
    <>
      {/* <RouterProvider router={myRouter}/> */}
      <Routing />
      <Toaster />
    </>
  );
};

export default App;
