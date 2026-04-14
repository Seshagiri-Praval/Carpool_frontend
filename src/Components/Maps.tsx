import { LoadScript } from "@react-google-maps/api";
import { useState } from "react";
import { GOOGLE_MAPS_API_KEY, LIBRARIES } from "../types/location"
import LocationInput from "./LocationInput";
import MapView from "./MapView";
import { type Location } from '../types/location'

export default function Maps() {
  // const [pickup, setPickup] = useState<Location | null>(null);
  // const [drop, setDrop] = useState<Location | null>(null);

  return (
    <LoadScript googleMapsApiKey={GOOGLE_MAPS_API_KEY} libraries={LIBRARIES}>
      {/* <h2>Choose Boarding and dropping points</h2> */}
      {/* <LocationInput label="Enter Pickup Location" onSelect={setPickup} />
      <LocationInput label="Enter Drop Location" onSelect={setDrop} /> */}
      <LocationInput/>
      {/* <MapView pickup={pickup} drop={drop} /> */}
    </LoadScript>
  );
}