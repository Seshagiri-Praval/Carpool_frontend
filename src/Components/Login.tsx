import { useContext, useState } from "react"
import { type ILoginType } from "../Types/CarPool";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "./Home";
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
                        navigate("/dashboard")
                        LoginState?.setIsLogin(true);
                    }
                })
                .catch(err => {
                    if(err.response)
                    {
                         console.log('Backend Error Data:', err.response.data);
                        console.log('Status Code:', err.response.status);
                    }
                })
        }
        catch (error) {
            console.log(error)
            navigate("/login")
            LoginState?.setIsLogin(false);
        }
    }

    return (
        <div className="login-container">
            <form onSubmit={(event) => handleFormSubmit(event)}>
                <div className="form-group mb-3">
                    <label htmlFor="email">Enter Email address</label>
                    <input type="email" className="form-control" id="email" placeholder="Enter email" name="email" value={loginData.email} onChange={(event) => handleInputChange(event)} />
                </div>
                <div className="form-group mb-3">
                    <label htmlFor="password">Enter Your Password</label>
                    <input type="password" className="form-control" id="password" placeholder="Enter password" name="password" value={loginData.password} onChange={(event) => handleInputChange(event)} />
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </div>
    )
}