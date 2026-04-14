import { useContext, useState } from "react"
import { type ILoginType } from "../types/CarPool";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../App";
import { toast, ToastContainer } from "react-toastify";
import { RequiredSymbol } from "../utilities/helper";
import { type ILoginError } from "../types/CarPool";
import { FormFieldValidation } from "../utilities/FormValidations";
import { CarpoolRoutes, CarpoolUrls } from "../constants/carpoolurls";
import "../styles/Login.css"
import { SetData } from "../constants/LocalStorage";
import { PostData } from "../constants/httpMethods";

export default function Login() {
    const [loginData, setLoginData] = useState<ILoginType>(initalData);
    const navigate = useNavigate();
    const LoginState = useContext(LoginContext)
    console.log(LoginState?.isLogin, LoginState?.user)
    const [LoginError, setLoginError] = useState<ILoginError>({ email: false, password: false })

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
        setLoginError((prev) => ({
            ...prev,
            [event.target.name]: event.target.value == "" ? false : FormFieldValidation(event.target.value, event.target.name)
        }))
    }

    function handleFormSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        for (let key in loginData) {
            if (loginData[key as keyof ILoginType] == "" || FormFieldValidation(loginData[key as keyof ILoginType], key) == true) {
                toast.error("please enter valid details for continuation", { autoClose: 1500, position: "top-right" });
                setLoginError((prev) => ({
                    ...prev,
                    [key]: true
                }))
                return;
            }
        }
        try {
            axios.post(CarpoolUrls.login, loginData)
                .then(res => {
                    if (res.status == 200) {
                        console.log(res.data)
                        console.log(res.data.user)
                        LoginState?.setUser(res.data.user);
                        SetData("user",res.data.user);
                        console.log(LoginState?.user)
                        LoginState?.setIsLogin(true);
                        setTimeout(() => {
                            navigate("/dashboard")
                        }, 1500);
                        toast.success("Loggined successfully", { autoClose: 1000, position: "top-right" });

                    }
                })
                .catch(err => {
                    if (err.response) {
                        toast.error("Details Incorrect", { autoClose: 2000, position: "top-right" });
                        console.log('Backend Error Data:', err.response.data);
                        console.log('Status Code:', err.response.status);
                    }
                })
        }
        catch (error) {
            console.log(error)
            LoginState?.setIsLogin(true);
            navigate(CarpoolRoutes.login)
        }


    //    try{
    //     PostData(CarpoolUrls.login,loginData)
    //     .then(res=>{
    //       console.log(res)
    //     })
    //     .then(re)
    //    }
    //    catch(err){
    //     console.log(err)
    //    }
    }

    return (
        <div className="login-wrapper d-flex">
            <div className="login-visual d-none d-md-flex flex-column justify-content-center align-items-center">
                <div className="overlay"></div>
                <div className="content text-center text-white">
                    <h2 className="fw-bold mb-3">Welcome Back</h2>
                    <p className="px-4">
                        Share rides, save fuel, and travel smarter with our carpool community.
                    </p>
                </div>
            </div>
            <div className="login-form-container d-flex justify-content-center align-items-center">
                <div className="login-card shadow-lg p-4 rounded-4">
                    <h3 className="text-center mb-4 fw-semibold">Login to Continue</h3>
                    <form onSubmit={(event) => handleFormSubmit(event)}>
                        <div className="form-group mb-3">
                            <label htmlFor="email" className="form-label fw-medium">
                                Email Address {RequiredSymbol()}
                            </label>
                            <input
                                type="email"
                                className="form-control custom-input"
                                id="email"
                                placeholder="you@example.com"
                                name="email"
                                value={loginData.email}
                                onChange={(event) => handleInputChange(event)}
                            />
                            {LoginError.email == true ? <span className="text-danger">Please Enter valid email</span> : <span className="text-success invisible" >No error</span>}
                        </div>

                        <div className="form-group mb-4">
                            <label htmlFor="password" className="form-label fw-medium">
                                Password {RequiredSymbol()}
                            </label>
                            <input
                                type="password"
                                className="form-control custom-input"
                                id="password"
                                placeholder="Enter your password"
                                name="password"
                                value={loginData.password}
                                onChange={(event) => handleInputChange(event)}
                            />
                            {LoginError.password == true ? <span className="text-danger">Please Enter valid password</span> : <span className="text-success invisible" >password accepted</span>}
                        </div>
                        <button type="submit" className="btn login-btn w-100 text-white">
                            Login
                        </button>
                    </form>
                </div>
            </div>
            <ToastContainer />
        </div>

    )
}