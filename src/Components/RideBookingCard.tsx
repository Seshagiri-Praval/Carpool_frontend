import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { CarpoolUrls } from "../constants/carpoolurls";
import { useState } from "react";

export default function RideBookingCard({ setShowCard, selectedRide, allRides, setAllRides }: any) {
    const navigate = useNavigate();
     const [seatsBooked,setSeatsBooked]=useState<number>(0);
     
    function CloseModal() {
        setShowCard(false)
    }

    
    function handleBooking(event: React.MouseEvent<HTMLButtonElement>) {
        const type = event.currentTarget.name
        if (type == "confirm" && seatsBooked>0) {
            console.log("ride confirmed");
            const res = allRides.map((ride: any) => {
                if (ride.EMAIL == selectedRide.EMAIL) {
                    return {
                        ...ride,
                        SEATSFILLED: ride.SEATSFILLED - 1
                    }
                }
                return ride
            })
            setAllRides(res);
            console.log(res);
            console.log(selectedRide)
            try {
                axios.post(CarpoolUrls.confirmRide, selectedRide)
                    .then(response => {
                        if (response.data && response.status == 200) {
                            console.log(response.data, response.status, response.statusText);
                            axios.put(CarpoolUrls.updateSeats+`/${seatsBooked-1}`, selectedRide)
                                .then(res => {
                                    if (res.status == 200) {
                                        toast.success("Ride confirmed Successfully. Happy Journey!!!", { autoClose: 1500, position: "top-right" });
                                        setTimeout(() => { navigate("/dashboard") }, 2000)
                                    }
                                })
                                .catch(err => {
                                    if (err.response && err.status == 500) {
                                        toast.error("Something went wrong. Book again after some time", { autoClose: 1500, position: "top-right" });
                                        setTimeout(() => { navigate(-1) }, 2000)
                                    }
                                })

                        }
                    })
                    .catch(error => {
                        if (error.response) {
                            console.log(error.response.data)
                            console.log(error.response.status)
                            toast.error("Unable to preoceed with current ride", { autoClose: 1500, position: "top-right" })
                            setTimeout(() => { navigate(-1) }, 2000)
                        }
                    })
            }
            catch (error) {
                return error;
            }
        }
        else{
            toast.error("Please choose valid number of seats!!!",{autoClose:1000,position:"top-right"})
        }
       
    }

    function decreseSeatsBooked(){
        if(seatsBooked>1)
        {
        setSeatsBooked(seatsBooked-1);
        }
    }

    function increaseSeatsBooked(){ 
        if(seatsBooked<selectedRide.SEATSFILLED)
        setSeatsBooked(seatsBooked+1)
       
    }

    return (
        <div className="booking-card">
            <div className="modal-backdrop fade show"></div>
                <div className="modal show d-block">
                    <div className="justify-content-around modal-dialog modal-dialog-centered modal-md modal-lg  modal-xxl">
                        <div className="modal-content w-50">
                            <div className="modal-header border-0 py-2">
                                <h2 className='modal-title fs-4'>Confirm Ride</h2>
                                <button type="button" className="btn-close" onClick={() => CloseModal()}></button>
                            </div>
                            <div className="modal-body ">
                                {selectedRide &&
                                    <div className="">
                                        <div className="text info">
                                            <p><b>Driver Name:</b>{selectedRide.FIRSTNAME + " " + selectedRide.LASTNAME}</p>
                                            <p><b>Vehicle Name:</b> {selectedRide.NAME}</p>
                                            <p><b>Vehicle Number:</b> {selectedRide.NUMBER}</p>
                                            <p><b>Seats Left:</b> {selectedRide.SEATSFILLED}</p>
                                            <div><b>wanted Seats:</b> <button className="decrement-bokings" onClick={decreseSeatsBooked} style={{borderRadius:"80%", background:"red", color:"white",border:"none"}}>-</button> <b>{seatsBooked}</b> <button onClick={increaseSeatsBooked} className="incremenrt-bookings bg-success" style={{borderRadius:"80%", color:"white",border:"none"}}>+</button></div>
                                        </div>
                                        <div className="ride-booking-btn">
                                            <button className="btn btn-success" name="confirm" onClick={(event) => handleBooking(event)}>Confirm</button>
                                            <button className="btn btn-danger" name="cancel" onClick={(event) => handleBooking(event)}>Cancel</button>
                                        </div>
                                    </div>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            
            <ToastContainer />
        </div>
    )
}