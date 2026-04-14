import { useLocation } from "react-router-dom"
import { type IVehicleDetails } from "../types/CarPool";
import RideBookingCard from "./RideBookingCard";
import { useState } from "react";
import { Button } from "react-bootstrap";

export function AvailableRides() {
    const [showCard, setShowCard] = useState<boolean>(false);
    const [selectedRide, setSelectedRide] = useState<any>(null)
    const data = useLocation();
    const [allRides, setAllRides] = useState(data.state)

    function handleBooking(ride: any) {
        console.log(ride)
        setSelectedRide(ride);
        setShowCard(true);
        console.log(selectedRide);
    }

    function renderTableData(AllRides: IVehicleDetails[]) {
        const res = AllRides?.map((ride: any, index: number) => (
            <tr className="ride-details" key={index}>
                <td>{index + 1}</td>
                <td>{ride.FIRSTNAME}</td>
                <td>{ride.LASTNAME}</td>
                <td>{ride.MOBILE_NUMBER}</td>
                <td>{ride.NAME}</td>
                <td>{ride.NUMBER}</td>
                <td>{ride.SEATSFILLED}</td>
                <td><button onClick={() => handleBooking(ride)} className="btn btn-sm btn-primary m-0" style={{ pointerEvents: ride.SEATSFILLED == 0 ? "none" : "auto" }}>{ride.SEATSFILLED == 0 ? "No More" : "Book Now"}</button></td>
            </tr>
        ))
        return res;
    }

    return (
        <div className="ride-details-container p-3">
            <table className="table table-success table-striped caption-top">
                 <caption className="text-center"><b>Available Rides on the way....</b></caption>
                <thead>
                    <tr>
                        <th scope="col">SNO</th>
                        <th scope="col">FirstName</th>
                        <th scope="col">LastName</th>
                        <th scope="col">Mobile Number</th>
                        <th scope="col">Vehicle Number</th>
                        <th scope="col">Vehicle Name</th>
                        <th scope="col">Availble Seats</th>
                        <th scope="col">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {renderTableData(allRides)}
                </tbody>
            </table>
            {(showCard && selectedRide != null) && <RideBookingCard setShowCard={setShowCard} selectedRide={selectedRide} allRides={allRides} setAllRides={setAllRides} />}
        </div>
    )
}