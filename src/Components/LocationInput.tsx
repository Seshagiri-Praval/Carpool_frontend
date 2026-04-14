import { Autocomplete } from "@react-google-maps/api";
import { useRef, useState } from "react";
import { type Location } from "../types/location";
import '../styles/Map.css'
import MapView from "./MapView";

interface Props {
  label: string;
  onSelect: (location: Location) => void;
}

export default function LocationInput() {
  const[pickup,setPickup]=useState<Location|null>(null);
  const[drop,setDropping]=useState<Location|null>(null);
  const autoRef = useRef<google.maps.places.Autocomplete | null>(null);

  const handleBoardingPlace = () => {
    const place = autoRef.current?.getPlace();

    if (!place || !place.geometry) return;

    const location: Location = {
      lat: place.geometry.location!.lat(),
      lng: place.geometry.location!.lng(),
      address: place.formatted_address || "",
    };
    setPickup(location);
  };

  const handleDroppingPlace = () => {
    const place = autoRef.current?.getPlace();

    if (!place || !place.geometry) return;

    const location: Location = {
      lat: place.geometry.location!.lat(),
      lng: place.geometry.location!.lng(),
      address: place.formatted_address || "",
    };
    setDropping(location);
  };
  return (
    <div>
    <div className="map-input-container">
    <Autocomplete
      onLoad={(ref) => (autoRef.current = ref)}
      onPlaceChanged={handleBoardingPlace}      
    >
      <input
        className="form form-control"
        type="text"
        placeholder="Enter Boarding Point"
        style={{ width: "300px", margin: "10px", padding: "8px"}}
        name="boarding"
      />
    </Autocomplete>
    <Autocomplete
      onLoad={(ref) => (autoRef.current = ref)}
      onPlaceChanged={handleDroppingPlace}
    >
      <input
        className="form form-control"
        type="text"
        placeholder="Enter Boarding Point"
        style={{ width: "300px", margin: "10px", padding: "8px"}}
        name="dropping"
      />
    </Autocomplete>
    </div>
     <MapView pickup={pickup} drop={drop} />
  </div>
  );
}