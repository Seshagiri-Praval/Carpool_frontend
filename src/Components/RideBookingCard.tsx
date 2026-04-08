import { Modal } from "react-bootstrap"
import axios from "axios";

export default function RideBookingCard({ setShowCard,ride: selectedRide}:any) {
    console.log(setShowCard,selectedRide)
    function handleBooking(event:React.MouseEvent<HTMLButtonElement>){
       const type=event.currentTarget.name
       if(type=="confirm"){
            console.log("ride confirmed");
            //increment the seat filled
            // try{
            //     axios.post("https://localhost:7050/confirmride",selectedRide)
            //     .then(response=>{
            //         if(response.data){
            //             console.log(response.data,response.status,response.statusText);
            //         }
            //     })
            //     .catch(error=>{
            //         if(error.response){
            //             console.log(error.response.data)
            //             console.log(error.response.status)
            //         }
            //     })
            // }
            // catch(error){
            //     return error;
            // }

       }
       setShowCard(false)
    }
    return (
        <div className="booking-card">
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
        </div>
    )
}