import React from "react";
import { useRouteError } from "react-router";
import Navber from "../Components/Navber";
import Footer from "../Components/Footer";

const ErrorPage = () => {
  
      const error = useRouteError()

  return (
    <>
      <Navber></Navber>
      <div>{error.message}</div>
      <Footer></Footer>
    </>
  )
     
 
};

export default ErrorPage;
