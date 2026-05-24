import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

function Rootlayout() {
  return (<>
     <div className="h-15 text-gray bg-gradient-to-r from-brown-200 to-brown-600 text-white flex items-center  justify-center px-3 shadow-lg">

      <h1 className="text-4xl  font-bold">
      📝  E-Class
      </h1>

    </div>
    <div className="flex">

      <Navbar />

      <div className="ml-64 w-full min-h-screen">

        <Outlet />

        <Footer />

      </div>

    </div></>
  );
}

export default Rootlayout;