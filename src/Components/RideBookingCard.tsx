import { Modal } from "react-bootstrap"
import axios from "axios";
import { Prev } from "react-bootstrap/esm/PageItem";
import { type IVehicleDetails } from "../types/CarPool";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

export default function RideBookingCard({ setShowCard, selectedRide, allRides, setAllRides }: any) {
    const navigate = useNavigate();
    function CloseModal() {
        setShowCard(false)
    }
    function handleBooking(event: React.MouseEvent<HTMLButtonElement>) {
        const type = event.currentTarget.name
        if (type == "confirm") {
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
                axios.post("https://localhost:7050/confirmride", selectedRide)
                    .then(response => {
                        if (response.data && response.status == 200) {
                            console.log(response.data, response.status, response.statusText);
                            axios.put("https://localhost:7050/updateseats",selectedRide)
                            .then(res=>{
                                if(res.status==200){
                                    toast.success("Ride confirmed Successfully. Happy Journey!!!", { autoClose: 1500, position: "top-right" });
                                     setTimeout(() => { navigate("/dashboard") }, 2000)
                                }
                            })
                            .catch(err=>{
                                if(err.response && err.status==500){
                                    toast.error("Something went wrong. Book again after some time",{autoClose:1500,position:"top-right"});
                                    setTimeout(()=>{navigate(-1)})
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
        setShowCard(false)
    }


    return (
        <div className="booking-card">
            <div className="modal-backdrop fade show">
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
                                            <p>Driver Name:{selectedRide.FIRSTNAME + " " + selectedRide.LASTNAME}</p>
                                            <p>Vehicle Name: {selectedRide.NAME}</p>
                                            <p>Vehicle Number: {selectedRide.NUMBER}</p>
                                            <p>Seats Left: {selectedRide.SEATSFILLED}</p>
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
            </div>
        <ToastContainer/>
        </div>
    )
}