import { useContext } from "react";
import AuthContext from "../../Provider/AuthContext";
import { Navigate, useLocation } from "react-router";

const PrivateRoutes = ({children}) => {
    
    const {user, loading} =useContext(AuthContext);
    const location =useLocation();

    if(loading){
        return <div className="flex justify-center items-center min-h-dvh">
            <span className="loading loading-dots loading-xl"></span>
        </div>
    }
  
    if(user){
        return children;
    }
    return(<Navigate state={location.pathname} to='/login'></Navigate>)
};

export default PrivateRoutes;