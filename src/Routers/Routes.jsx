import { createBrowserRouter } from "react-router";
import App from "../App";
import Products from "../Pages/Products";
import Home from "../Pages/Home";
import MainaLayouts from "../Layouts/MainaLayouts";
import ErrorPage from "../Pages/ErrorPage";
import Wishlist from "../Pages/Wishlist";
import ProductDetails from "../Pages/ProductDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainaLayouts,
    errorElement: <ErrorPage></ErrorPage>,
    hydrateFallbackElement: <h1>Loading....</h1>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/products",
        Component: Products,
      },
      {
        path: "/wishlist",
        Component: Wishlist,
      },
      {
        path: "/products/:id",
        Component: ProductDetails,
      },
    ],
  },

  //   {
  //     path: "/",
  //     Component: App,
  //   },
  //   {
  //     path: "/",
  //     Component: App,
  //   },
]);
