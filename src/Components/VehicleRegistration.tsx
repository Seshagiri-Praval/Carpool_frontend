import React, { useState } from "react"
import type { IVehicleDetails } from "../types/CarPool"
import axios from "axios"
import { JWTSetUP } from "../utilities/interceptors"
import { useNavigate, type data } from "react-router-dom"
import { toast, ToastContainer } from "react-toastify"
function initData() {
    return {
        name: "",
        number: "",
        boarding: "",
        dropping: "",
        seatsFilled: 0,
        date: null
    }
}

function requiredSymbol() {
    return (
        <span className="text-danger">*</span>
    )
}


export function VehicleRegistration() {
    const [vehicleDetails, setVehicleDetails] = useState<IVehicleDetails>(initData);
    const navigate=useNavigate();
    function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        setVehicleDetails({
            ...vehicleDetails,
            [event.target.name]: event.target.value
        })
    }

    function handleFormSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        console.log(vehicleDetails);
        try {
            axios.post("https://localhost:7050/registervehicle", vehicleDetails)
                .then(res => {
                    console.log(res)
                    if (res.data && res.status==200) {
                        console.log(res.data, res.status, res.statusText);
                        toast.success("Vehicle Registered Successfully.Happy Journey!!!",{autoClose:1500,position:"top-right"})
                    }
                })
                .catch(error =>
                    { 
                        if(error.response){
                            console.log(error.response.data,error.response.status,error.response.statusText)
                            toast.error("Something went wrong. please try after some time",{autoClose:1500,position:"top-right"})
                        }
        })
        }
        catch (error) {
            console.log(error)
        }
        setTimeout(()=>{navigate("/dashboard")},2000)
    }
    return (
        <div className="vehicle-registration-container">
            <form onSubmit={(event) => handleFormSubmit(event)}>
                <div className="form-row row mb-3">
                    <div className="form-group col-md-6">
                        <label htmlFor="vehicleName">Vehicle Name{requiredSymbol()}</label>
                        <input type="text" className="form-control vehicleName" id="vehicleName" name="name" onChange={(event) => handleInputChange(event)} value={vehicleDetails.name} />
                    </div>
                    <div className="form-group col-md-6">
                        <label htmlFor="vehicleNumber">Vehicle Number{requiredSymbol()}</label>
                        <input type="text" className="form-control vehicleNumber" id="vehicleNumber" name="number" onChange={(event) => handleInputChange(event)} value={vehicleDetails.number} />
                    </div>
                </div>
                <div className="form-row row mb-3">
                    <div className="form-group col-md-6">
                        <label htmlFor="boardingPlace">Boarding Place{requiredSymbol()}</label>
                        <input type="text" className="form-control boardingPlace" id="boardingPlace" name="boarding" onChange={(event) => handleInputChange(event)} value={vehicleDetails.boarding} />
                    </div>
                    <div className="form-group col-md-6">
                        <label htmlFor="droppingPlace">Dropping Place{requiredSymbol()}</label>
                        <input type="text" className="form-control droppingPlace" id="droppingPlace" name="dropping" onChange={(event) => handleInputChange(event)} value={vehicleDetails.dropping} />
                    </div>
                </div>
                <div className="form-group mb-3">
                    <label htmlFor="seatsFilled">SeatsFillled{requiredSymbol()}</label>
                    <input type="number" min={0} max={4} className="form-control seatsFilled" id="seatsFilled" name="seatsFilled" onChange={(event) => handleInputChange(event)} value={vehicleDetails.seatsFilled} />
                </div>
                <div className="form-group mb-3">
                    <label htmlFor="date">Date{requiredSymbol()}</label>
                    <input type="date" className="form-control date" id="date" name="date" onChange={(event) => handleInputChange(event)} />
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
            <ToastContainer/>
        </div>
    )
}