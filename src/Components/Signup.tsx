import React, { useState } from "react"
import { type IUserDetails } from "../types/CarPool"
import axios from "axios"
import { FormFieldValidation } from "../utilities/FormValidations"
import { useNavigate } from "react-router-dom"
import { toast, ToastContainer } from "react-toastify"
import { type ISignupError } from "../types/CarPool"
import { CarpoolUrls } from "../constants/carpoolurls"

function requiredSymbol() {
    return (
        <span className="text-danger">*</span>
    )
}

function intialData() {
    let details = {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        mobile_number: "",
        address: ""
    }
    return details;
}

function intiErrorState() {
    return {
        firstName: false,
        lastName: false,
        email: false,
        password: false,
        mobile_number: false,
        address: false
    }
}

export function Signup() {
    const [userDetails, setUserDetails] = useState<IUserDetails>(intialData);
    const [signupError, setSignupError] = useState<ISignupError>(intiErrorState);
    const navigate = useNavigate();

    function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
        setUserDetails({
            ...userDetails,
            [e.target.name]: e.target.name == "mobile_number" ? e.target.value.replace(/\D/g, "") : e.target.value
        })
        setSignupError((prev) => ({
            ...prev,
            [e.target.name]: e.target.value == "" ? false : FormFieldValidation(e.target.value, e.target.name)
        }))
        console.log(FormFieldValidation(e.target.value, e.target.name));
    }

    function handleFormSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        for (let key in userDetails) {
            if (userDetails[key as keyof IUserDetails] == "" || FormFieldValidation(userDetails[key as keyof IUserDetails], key) == true) {
                setSignupError((prev) => ({
                    ...prev,
                    [key]: true
                }))
                toast.error("Please enter valid Details to register succesfully.", { autoClose: 1500, position: "top-right" })
                return;
            }
        }
        console.log(event.target, userDetails);
        try {
            axios.post(CarpoolUrls.register, userDetails)
                .then(res => {
                    if (res.data && res.status == 200) {
                        console.log(res.data)
                        toast.success("Registration Done Successfully. Please Login", { autoClose: 1500, position: "top-right" })
                        setTimeout(() => { navigate("/login") }, 2000)
                    }
                })
                .catch(error => {
                    if (error.response) {
                        console.log(error.response, error.status, error.statusText);
                        toast.error("Internal server error. try after some time", { autoClose: 1000, position: "top-right" })
                        setTimeout(() => { navigate("/") }, 1500)
                    }
                })
            setUserDetails(intialData);

        }
        catch (error) {
            console.log(error);
        }
    }
    return (
        <div className="signup-container">
            <div className="signup-card">
                <div className="signup-header text-center mb-3">
                    <h4 className="fw-semibold mb-1">Join Carpool</h4>
                </div>
                <form onSubmit={(event) => handleFormSubmit(event)}>
                    <div className="form-row row mb-2">
                        <div className="form-group col-md-6">
                            <label htmlFor="firstName" className="form-label mb-0">
                                First Name {requiredSymbol()}
                            </label>
                            <input
                                type="text"
                                className="form-control custom-input firstName"
                                id="firstName"
                                name="firstName"
                                onChange={(event) => handleInputChange(event)}
                                value={userDetails.firstName}
                                placeholder="Enter your firstname"
                            />
                            {signupError.firstName ? <span className="text-danger">Enter valid First Name</span> : <span className="text-success invisible">First Name Accepted</span>}
                        </div>

                        <div className="form-group col-md-6">
                            <label htmlFor="lastName" className="form-label mb-0">
                                Last Name {requiredSymbol()}
                            </label>
                            <input
                                type="text"
                                className="form-control custom-input lastName"
                                id="lastName"
                                name="lastName"
                                onChange={(event) => handleInputChange(event)}
                                value={userDetails.lastName}
                                placeholder="Enter your Lastname"
                            />
                            {signupError.lastName ? <span className="text-danger">Enter valid Last Name</span> : <span className="text-success invisible">Last Name Accepted</span>}

                        </div>
                    </div>

                    <div className="form-row row mb-2">
                        <div className="form-group col-md-6">
                            <label htmlFor="email" className="form-label mb-0">
                                Email {requiredSymbol()}
                            </label>
                            <input
                                type="email"
                                className="form-control custom-input email"
                                id="email"
                                name="email"
                                onChange={(event) => handleInputChange(event)}
                                value={userDetails.email}
                                placeholder="Enter your email"
                            />
                            {signupError.email ? <span className="text-danger">Enter valid email</span> : <span className="text-success invisible">Email Accepted</span>}

                        </div>

                        <div className="form-group col-md-6">
                            <label htmlFor="mobile_number" className="form-label mb-0">
                                Mobile Number {requiredSymbol()}
                            </label>
                            <input
                                type="tel"
                                inputMode="numeric"
                                maxLength={10}
                                className="form-control custom-input mobile_number"
                                id="mobile_number"
                                name="mobile_number"
                                onChange={(event) => handleInputChange(event)}
                                value={userDetails.mobile_number}
                                placeholder="Enter your mobile number"
                            />
                            {signupError.mobile_number ? <span className="text-danger">Enter valid Mobile Number</span> : <span className="text-success invisible">Mobile Number Accepted</span>}
                        </div>
                    </div>

                    <div className="form-group mb-2">
                        <label htmlFor="password" className="form-label mb-0">
                            Password {requiredSymbol()}
                        </label>
                        <input
                            type="password"
                            className="form-control custom-input password"
                            id="password"
                            name="password"
                            onChange={(event) => handleInputChange(event)}
                            value={userDetails.password}
                            placeholder="Enter your password"
                        />
                        {signupError.password ? <span className="text-danger">Enter valid password</span> : <span className="text-success invisible">Password Accepted</span>}
                    </div>

                    <div className="form-group mb-1">
                        <label htmlFor="address" className="form-label mb-0">
                            Address {requiredSymbol()}
                        </label>
                        <input
                            type="text"
                            className="form-control custom-input address"
                            id="address"
                            name="address"
                            onChange={(event) => handleInputChange(event)}
                            value={userDetails.address}
                            placeholder="Enter your address"
                        />
                        {signupError.address ? <span className="text-danger">Enter valid Address</span> : <span className="text-success invisible">Address Accepted</span>}
                    </div>
                    <button type="submit" className="btn btn-primary signup-btn w-100">
                        Register
                    </button>
                </form>
                <ToastContainer />
            </div>
        </div>
    )
}