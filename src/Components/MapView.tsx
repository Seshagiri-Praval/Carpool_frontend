import { GoogleMap,Marker } from "@react-google-maps/api";
import { type Location } from "../types/location";
import RouteRenderer from './RouteRender'
import { useState } from "react";

interface Props {
  pickup: Location | null;
  drop: Location | null;
}

const containerStyle = {
  width: "100%",
  height: "500px",
};

const defaultCenter = {
  lat: 17.385044,
  lng: 78.486671,
};

export default function MapView({ pickup, drop }: Props) {
  const [distance, setDistance] = useState("");
  const [duration, setDuration] = useState("");

  return (
    <div className="map-container">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={pickup || defaultCenter}
        zoom={13}
      >
        <Marker position={defaultCenter}/>
        <RouteRenderer
          pickup={pickup}
          drop={drop}
          onDistanceCalculated={(dist, dur) => {
            setDistance(dist);
            setDuration(dur);
          }}
        />
      </GoogleMap>

      {distance && (
        <div style={{ marginTop: "10px" }}>
          <p>Distance: {distance}</p>
          <p>Duration: {duration}</p>
        </div>
      )}
    </div>
  );
}