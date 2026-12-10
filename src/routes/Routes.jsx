import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import Home from "../pages/Home/Home";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import UpdateProfile from "../pages/UpdateProfile/UPdateProfile";
import Profile from "../pages/Profile/Profile";
import Login from "../pages/Login/Login";
import EstateDetails from "../pages/EstateDetails/EstateDetails";
import SellWithUs from "../pages/SellWithUs/SellWithUs";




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
          Component: UpdateProfile,
        },
        {
          path: "/sell-with-us",
          Component: SellWithUs,
        },
        {
          path: "/profile",
          Component: Profile,
        },
        {
          path: "/login",
          Component: Login,
        },
    ]
  },
]);

export default router;