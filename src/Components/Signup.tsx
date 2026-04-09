import React, { useState } from "react"
import { type IUserDetails } from "../types/CarPool"
import axios from "axios"
import { FormFieldValidation } from "../utilities/FormValidations"
import { useNavigate } from "react-router-dom"
import { toast, ToastContainer } from "react-toastify"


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
export function Signup() {
    const [userDetails, setUserDetails] = useState<IUserDetails>(intialData)
    const navigate=useNavigate();
    function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
        setUserDetails({
            ...userDetails,
            [e.target.name]: e.target.value 
        })
         console.log(FormFieldValidation(e.target.value,e.target.name));
    }
    function handleFormSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        console.log(event.target, userDetails);
        try {
           axios.post("https://localhost:7050/register",userDetails)
           .then(res=>{
                if(res.data && res.status==200){
                    console.log(res.data)
                    toast.success("Registration Done Successfully. Please Login",{autoClose:1500,position:"top-right"})
                    setTimeout(()=>{navigate("/login")},2000)
                }
           })
           .catch(error=>{
            if(error.response){
                console.log(error.response,error.status,error.statusText);
                toast.error("Internal server error. try after some time",{autoClose:1000,position:"top-right"})
                setTimeout(()=>{navigate("/")},1500)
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
            <form onSubmit={(event) => handleFormSubmit(event)}>
                <div className="form-row row mb-2">
                <div className="form-group col-md-6">
                    <label htmlFor="firstName">FirstName{requiredSymbol()}</label>
                    <input type="text" className="form-control firstName" id="firstName" name="firstName" onChange={(event) => handleInputChange(event)} value={userDetails.firstName} />
                </div>
                <div className="form-group col-md-6">
                    <label htmlFor="lastName">LastName{requiredSymbol()}</label>
                    <input type="text" className="form-control lastName" id="lastName" name="lastName" onChange={(event) => handleInputChange(event)} value={userDetails.lastName} />
                </div>
                </div>
                <div className="form-row row mb-2">
                <div className="form-group col-md-6">
                    <label htmlFor="email">Email{requiredSymbol()}</label>
                    <input type="email" className="form-control email" id="email" name="email" onChange={(event) => handleInputChange(event)} value={userDetails.email} />
                </div>
                <div className="form-group col-md-6">
                    <label htmlFor="mobile_number">Mobile Number{requiredSymbol()}</label>
                    <input type="number" maxLength={10} className="form-control mobile_number" id="mobile_number" name="mobile_number" onChange={(event) => handleInputChange(event)} value={userDetails.mobile_number} />
                </div>
                </div>
                <div className="form-group mb-2">
                    <label htmlFor="password">Password{requiredSymbol()}</label>
                    <input type="password" className="form-control password" id="password" name="password" onChange={(event) => handleInputChange(event)} value={userDetails.password} />
                </div>
                <div className="form-group mb-2">
                    <label htmlFor="address">Address{requiredSymbol()}</label>
                    <input type="text" className="form-control address" id="address" name="address" onChange={(event) => handleInputChange(event)} value={userDetails.address} />
                </div>
                <button type="submit" className="btn btn-primary">Register</button>
            </form>
            <ToastContainer/>
        </div>
    )
}