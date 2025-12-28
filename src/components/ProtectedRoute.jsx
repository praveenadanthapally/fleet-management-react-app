import {Navigate} from "react-router-dom";
import {useContext} from "react";
import {AuthContext} from"../context/AuthContext";
const ProtectedRoute =({children})=>{
    const {isAuth}=useContext(AuthContext);
    return isAuth ? children: <Navigate to="/login"/>;
};
export default ProtectedRoute;
