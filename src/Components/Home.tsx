import Navbar from "./Navbar"
import { createContext,useState } from "react";
import {type ILoginContext } from "../Types/CarPool";

export const LoginContext=createContext<ILoginContext| null>(null);
export default function Home()
{
    const[isLogin,setIsLogin]=useState<boolean>(false)
    return(
        <>
        <LoginContext.Provider value={{isLogin,setIsLogin}}>
        <Navbar/>
        <div className="home-container">
              
        </div>
        </LoginContext.Provider>
        </>
    )
}