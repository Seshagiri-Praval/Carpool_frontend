import { Modal } from "react-bootstrap"
import axios from "axios";
import { Prev } from "react-bootstrap/esm/PageItem";
import {type IVehicleDetails } from "../types/CarPool";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

export default function RideBookingCard({ setShowCard,selectedRide,setSelectedRide}:any) {
    const navigate=useNavigate();
    function handleBooking(event:React.MouseEvent<HTMLButtonElement>){
       const type=event.currentTarget.name
       if(type=="confirm"){
            console.log("ride confirmed");
            setSelectedRide((prev:any)=>({
                ...prev,
                SEATSFILLED:prev.SEATSFILLED-1
            }))
            console.log(selectedRide)
            try{
                axios.post("https://localhost:7050/confirmride",selectedRide)
                .then(response=>{
                    if(response.data && response.status==200){
                        console.log(response.data,response.status,response.statusText);
                        toast.success("Ride confirmed Successfully. Happy Journey!!!",{autoClose:1500,position:"top-right"});
                        setTimeout(()=>{navigate("/dashboard")},2000)
                    }
                })
                .catch(error=>{
                    if(error.response){
                        console.log(error.response.data)
                        console.log(error.response.status)
                        toast.error("Unable to preoceed with current ride",{autoClose:1500,position:"top-right"})
                        setTimeout(()=>{navigate(-1)},2000)
                    }
                })
            }
            catch(error){
                return error;
            }

       }
       setShowCard(false)
    }
    return (
        <div className="booking-card">
            {toast.success("csdvdscsc",{autoClose:5000})};
            {selectedRide && 
            <div className="card">
                <img src="..." className="card-img-top" alt="..."/>
                    <div className="card-body">
                        <h5 className="card-title">Confirm Ride</h5>
                        <p>{selectedRide.FIRSTNAME}</p>
                        <p>{selectedRide.LASTNAME}</p>
                        <p> {selectedRide.NAME}</p>
                        <p>{selectedRide.NUMBER}</p>
                        <p>{selectedRide.SEATSFILLED}</p>
                    </div>
                <div className="ride-booking-btn">
                    <button className="btn btn-success" name="confirm" onClick={(event)=>handleBooking(event)}>Confirm</button>
                    <button className="btn btn-danger" name="cancel" onClick={(event)=>handleBooking(event)}>Cancel</button>
                </div>
            </div>
            }
            <ToastContainer/>
        </div>
    )
}