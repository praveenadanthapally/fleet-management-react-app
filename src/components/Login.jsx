import { useState,useRef,useEffect,useContext } from "react";
import { useNavigate } from "react-router-dom";
import {AuthContext } from "../context/AuthContext";
const Login=()=>{
    const[email,setEmail]=useState("");
    const[pass,setPass]=useState("");
    const emailRef=useRef();
    const { setIsAuth}=useContext(AuthContext);
    const navigate=useNavigate();

    useEffect(()=>{
        emailRef.current.focus();
    },[]);
    const handleLogin=()=>{
        if(email==="admin@gmail.com" && pass==="admin1234")
        {
            alert("login sucesssful");
            setIsAuth(true);
            navigate("/admin");
        }
        else{
            alert("wrng");

        }
    };
    return(
        <div>
            <input ref={emailRef} placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
            <input placeholder="password" type="password" onChange={e=>setPass(e.target.value)}/>
            <button onClick={handleLogin}>Login</button>
        </div>
    );
};
export default Login;