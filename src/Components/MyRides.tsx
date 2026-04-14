import { useLocation } from "react-router-dom"
import '../styles/MyRide.css'
export default function MyRides() {
    const data = useLocation();
    console.log(data);
    const myrides = data.state;

    function renderRideDetails(myrides: any) {
        return myrides.map((ride: any, index: number) => (
            <div key={index + 1} className="ride-details m-2 pl-2 card">
                <p><b>Drive Name:</b> {ride.DRIVER_FIRSTNAME + " " + ride.DRIVER_LASTNAME}</p>
                <p><b>Boarding Place:</b> {ride.BOARDING_PLACE}</p>
                <p><b>Dropping Place:</b> {ride.DROPPING_PLACE}</p>
                <p><b>Ride Date:</b> {ride.RIDE_DATE}</p>
            </div>
        ))
    }

    return (
        <div className="myrides-container d-flex flex-row m-3 flex-wrap">
            {renderRideDetails(myrides)}
        </div>
    )
}