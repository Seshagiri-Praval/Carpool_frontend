import { useContext, useState } from "react"
import { type ILoginType } from "../types/CarPool";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "./Home";
import { toast, ToastContainer } from "react-toastify";
import { RequiredSymbol } from "../utilities/helper";
export default function Login() {
    const [loginData, setLoginData] = useState<ILoginType>(initalData);
    const navigate = useNavigate();
    const LoginState=useContext(LoginContext)

    function initalData() {
        return {
            email: "",
            password: ""
        }
    }
    function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        setLoginData({
            ...loginData,
            [event.target.name]: event.target.value
        })
    }

    function handleFormSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        try {
            axios.post("https://localhost:7050/login", loginData)
                .then(res => {
                    if(res.status==200)
                    {
                        console.log(res.data)
                        toast.success("Loggined successfully",{autoClose:1000,position:"top-right"});
                        setTimeout(() => {
                             navigate("/dashboard")
                        }, 2000);
                       
                        LoginState?.setIsLogin(true);
                    }
                })
                .catch(err => {
                    if(err.response)
                    {
                        toast.error("Details Incorrect",{autoClose:2500,position:"top-right"});
                         console.log('Backend Error Data:', err.response.data);
                        console.log('Status Code:', err.response.status);
                    }
                })
        }
        catch (error) {
            console.log(error)
             LoginState?.setIsLogin(true);
            navigate("/login") 
        }
    }

    return (
        <div className="login-container">
            <form onSubmit={(event) => handleFormSubmit(event)}>
                <div className="form-group mb-3">
                    <label htmlFor="email">Enter Email address{RequiredSymbol()}</label>
                    <input type="email" className="form-control" id="email" placeholder="Enter email" name="email" value={loginData.email} onChange={(event) => handleInputChange(event)} />
                </div>
                <div className="form-group mb-3">
                    <label htmlFor="password">Enter Your Password{RequiredSymbol()}</label>
                    <input type="password" className="form-control" id="password" placeholder="Enter password" name="password" value={loginData.password} onChange={(event) => handleInputChange(event)} />
                </div>
                <button type="submit" className="btn btn-primary">Login</button>
            </form>
            <ToastContainer/>
        </div>
    )
}