import React from "react";
import Navber from "../Components/Navber";
import { Outlet } from "react-router";
import Footer from "../Components/Footer";

const MainaLayouts = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navber></Navber>

      <main className="max-w-screen-xl mx-auto w-full py-4 md:py-8 lg:py-12 px-4 md:px-8 lg:px-12 flex-1">
        <Outlet></Outlet>
      </main>
      <Footer></Footer>
    </div>
  );
};

export default MainaLayouts;
