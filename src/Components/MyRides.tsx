import { useLocation } from "react-router-dom"
import '../styles/MyRide.css'
export default function MyRides() {
    const data = useLocation();
    console.log(data);
    const myrides = data.state;

    function renderRideDetails(myrides: any) {
        return myrides.map((ride: any, index: number) => (
            <div key={index + 1} className="ride-details m-2 pl-2">
                <p>Boarding Place: {ride.BOARDING_PLACE}</p>
                <p>Dropping Place: {ride.DROPPING_PLACE}</p>
                <p>Drive Name: {ride.DRIVER_FIRSTNAME + " " + ride.DRIVER_LASTNAME}</p>
                <p>Ride Date: {ride.RIDE_DATE}</p>
            </div>
        ))
    }

    return (
        <div className="myrides-container d-flex flex-row m-3 flex-wrap">
            {renderRideDetails(myrides)}
        </div>
    )
}