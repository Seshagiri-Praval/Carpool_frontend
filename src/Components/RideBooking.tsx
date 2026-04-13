import React, { useState } from "react"
import type { IVehicleDetails, IBookRide } from "../types/CarPool"
import { RequiredSymbol } from "../utilities/helper";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { createContext } from "react";
import { toast, ToastContainer } from "react-toastify";
import { CarpoolUrls } from "../constants/carpoolurls";
import { type ISearchError } from "../types/CarPool";
import { ValidateSearchRide } from "../utilities/FormValidations";
const RidesContext = createContext<IVehicleDetails[]>([])

function initalData() {
    return {
        boarding: "",
        dropping: ""
    }
}

export default function RideBooking() {
    const [rideDetails, setRideDetails] = useState<IBookRide>(initalData());
    const [rides, setRides] = useState<IVehicleDetails[]>([]);
    const [searchRideError, setSearchRideError] = useState<ISearchError>({ boarding: false, dropping: false });
    const navigate = useNavigate();
    console.log(rides)

    function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        setRideDetails({
            ...rideDetails,
            [event.target.name]: event.target.value
        })
        setSearchRideError((prev) => ({
            ...prev,
            [event.target.name]: event.target.value == "" ? false : ValidateSearchRide(event.target.value, event.target.name)
        }))
    }

    function handleFormSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        console.log(rideDetails);
        try {
            axios.post(CarpoolUrls.rideDetails, rideDetails)
                .then(res => {
                    console.log(res.data);
                    if (res.status == 200 && res.data.length > 0) {
                        setRides(res.data)
                        navigate('/ridesdetails', { state: res.data })
                    }
                })
                .catch(err => {
                    if (err.response) {
                        console.log(err.response)
                        toast.info("No rides on this way. please wait for some time", { autoClose: 1500, position: "top-right" });
                    }
                })
        }
        catch (Error) {
            console.log(Error)
        }
    }

    return (
        <div className="ride-booking-container">
            <form onSubmit={(event) => handleFormSubmit(event)}>
                <div className="form-group mb-3">
                    <label htmlFor="boarding">Boarding Place{RequiredSymbol()}</label>
                    <input type="text" className="form-control boarding" id="boarding" name="boarding" onChange={(event) => handleInputChange(event)} value={rideDetails.boarding} />
                    {searchRideError.boarding ? <span className="text-danger">Enter valid Boarding point</span> : <span className="text-success invisible">Boarding Point Accepted</span>}
                </div>
                <div className="form-group mb-3">
                    <label htmlFor="dropping">Dropping Place{RequiredSymbol()}</label>
                    <input type="text" className="form-control dropping" id="dropping" name="dropping" onChange={(event) => handleInputChange(event)} value={rideDetails.dropping} />
                    {searchRideError.dropping ? <span className="text-danger">Enter valid Drpooing point</span> : <span className="text-success invisible">Dropping Point Accepted</span>}
                </div>
                <button type="submit" className="btn btn-primary">Search Rides</button>
            </form>
            <ToastContainer />
        </div>
    )
}