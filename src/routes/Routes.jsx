import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import Home from "../pages/Home/Home";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import UpdateProfile from "../pages/UpdateProfile/UPdateProfile";
import Profile from "../pages/Profile/Profile";
import Login from "../pages/Login/Login";




let router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>, 
    children : [
        {
          path: "/" ,
          Component: Home,
        },
        {
          path: "/updates",
          Component: UpdateProfile,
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