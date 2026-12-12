import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import Home from "../pages/Home/Home";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Login from "../pages/Login/Login";
import EstateDetails from "../pages/EstateDetails/EstateDetails";
import SellWithUs from "../pages/SellWithUs/SellWithUs";
import Register from "../pages/Register/Register";
import PrivateRoutes from "./PrivateRoutes/PrivateRoutes";
import UpdateProfile from "../pages/UpdateProfile/UpdateProfile";





let router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>, 
    children : [
        {
          path: "/" ,
          Component: Home,
          loader: async ()=> await fetch('/estate.json'),
        },
        {
          path: "/estates/:id" ,
          Component: EstateDetails,
          loader: async ()=> await fetch('/estate.json'),
        },
        {
          path: "/updates",
          element: <PrivateRoutes><UpdateProfile></UpdateProfile></PrivateRoutes>,
        },
        {
          path: "/sell-with-us",
          element: <PrivateRoutes><SellWithUs></SellWithUs></PrivateRoutes>,
        },

        {
          path: "/login",
          Component: Login,
        },
        {
          path: "/register",
          Component: Register,
        },
    ]
  },
]);

export default router;