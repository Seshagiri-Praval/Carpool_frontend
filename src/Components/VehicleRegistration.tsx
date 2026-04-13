import React, { useState } from "react"
import type { IVehicleRegisterError, IVehicleDetails } from "../types/CarPool"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { toast, ToastContainer } from "react-toastify"
import { CarpoolUrls } from "../constants/carpoolurls"
import { ValidateVehicleRegistrationData } from "../utilities/FormValidations"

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

function initError() {
    return {
        name: false,
        number: false,
        boarding: false,
        dropping: false,
        seatsFilled: false
    }
}

export function VehicleRegistration() {
    const [vehicleDetails, setVehicleDetails] = useState<IVehicleDetails>(initData);
    const [registrationError, setRegistrationError] = useState<IVehicleRegisterError>(initError())
    const navigate = useNavigate();

    function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        setVehicleDetails({
            ...vehicleDetails,
            [event.target.name]: event.target.value
        })
        setRegistrationError((prev) => ({
            ...prev,
            [event.target.name]: event.target.value == "" ? false : ValidateVehicleRegistrationData(event.target.value, event.target.name)
        }))
    }

    function handleFormSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        for (let key in vehicleDetails) {
            if (key != "date" && (vehicleDetails[key as keyof IVehicleDetails] == "" || ValidateVehicleRegistrationData(vehicleDetails[key as keyof IVehicleDetails] as string, key) == true)) {
                setRegistrationError((prev) => ({
                    ...prev,
                    [key]: true
                }))
                toast.error("Please enter valid details to register vehicle successfully:)", { autoClose: 1500, position: "top-right" })
                return
            }
        }
        console.log(vehicleDetails);
        try {
            axios.post(CarpoolUrls.vehicleRegistration, vehicleDetails)
                .then(res => {
                    console.log(res)
                    if (res.data && res.status == 200) {
                        console.log(res.data, res.status, res.statusText);
                        toast.success("Vehicle Registered Successfully.Happy Journey!!!", { autoClose: 1500, position: "top-right" })
                    }
                })
                .catch(error => {
                    if (error.response) {
                        console.log(error.response.data, error.response.status, error.response.statusText)
                        toast.error("Something went wrong. please try after some time", { autoClose: 1500, position: "top-right" })
                    }
                })
        }
        catch (error) {
            console.log(error)
        }
        setTimeout(() => { navigate("/dashboard") }, 2000)
    }

    return (
        <div className="vehicle-registration-container">
            <form onSubmit={(event) => handleFormSubmit(event)}>
                <div className="form-row row mb-3">
                    <div className="form-group col-md-6">
                        <label htmlFor="vehicleName">Vehicle Name{requiredSymbol()}</label>
                        <input type="text" maxLength={10} className="form-control vehicleName" id="vehicleName" name="name" onChange={(event) => handleInputChange(event)} value={vehicleDetails.name} />
                        {registrationError.name ? <span className="text-danger">Enter valid vehicle Name</span> : <span className="text-success invisible">vehicle name accepted</span>}
                    </div>
                    <div className="form-group col-md-6">
                        <label htmlFor="vehicleNumber">Vehicle Number{requiredSymbol()}</label>
                        <input type="text" className="form-control vehicleNumber" id="vehicleNumber" name="number" onChange={(event) => handleInputChange(event)} value={vehicleDetails.number} />
                        {registrationError.number ? <span className="text-danger">Enter valid vehicle Number</span> : <span className="text-success invisible">vehicle Number accepted</span>}
                    </div>
                </div>
                <div className="form-row row mb-3">
                    <div className="form-group col-md-6">
                        <label htmlFor="boardingPlace">Boarding Place{requiredSymbol()}</label>
                        <input type="text" className="form-control boardingPlace" id="boardingPlace" name="boarding" onChange={(event) => handleInputChange(event)} value={vehicleDetails.boarding} />
                        {registrationError.boarding ? <span className="text-danger">Enter valid Boarding point</span> : <span className="text-success invisible">Boarding point accepted</span>}
                    </div>
                    <div className="form-group col-md-6">
                        <label htmlFor="droppingPlace">Dropping Place{requiredSymbol()}</label>
                        <input type="text" className="form-control droppingPlace" id="droppingPlace" name="dropping" onChange={(event) => handleInputChange(event)} value={vehicleDetails.dropping} />
                        {registrationError.dropping ? <span className="text-danger">Enter valid Dropping point</span> : <span className="text-success invisible">Drpooing point accepted</span>}
                    </div>
                </div>
                <div className="form-group mb-3">
                    <label htmlFor="seatsFilled">SeatsFillled{requiredSymbol()}</label>
                    <input type="number" min={0} max={4} className="form-control seatsFilled" id="seatsFilled" name="seatsFilled" onChange={(event) => handleInputChange(event)} value={vehicleDetails.seatsFilled} />
                    {registrationError.seatsFilled ? <span className="text-danger">Enter valid seats number</span> : <span className="text-success invisible">number of seats accepted</span>}

                </div>
                <div className="form-group mb-3">
                    <label htmlFor="date">Date{requiredSymbol()}</label>
                    <input type="date" className="form-control date" id="date" name="date" onChange={(event) => handleInputChange(event)} />

                </div>
                <button type="submit" className="btn btn-primary">Register</button>
            </form>
            <ToastContainer />
        </div>
    )
}