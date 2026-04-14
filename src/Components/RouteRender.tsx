import {
  DirectionsRenderer,
  DirectionsService,
} from "@react-google-maps/api";
import { useState } from "react";
import {type Location } from "../types/location"

interface Props {
  pickup: Location | null;
  drop: Location | null;
  onDistanceCalculated: (distance: string, duration: string) => void;
}

export default function RouteRenderer({
  pickup,
  drop,
  onDistanceCalculated,
}: Props) {
  const [directions, setDirections] =
    useState<google.maps.DirectionsResult | null>(null);

  const callback = (result: google.maps.DirectionsResult | null, status: google.maps.DirectionsStatus) => {
    if (status === "OK" && result) {
      setDirections(result);

      const leg = result.routes[0].legs[0];
      onDistanceCalculated(leg.distance?.text || "", leg.duration?.text || "");
    }
  };

  if (!pickup || !drop) return null;

  return (
    <>
      <DirectionsService
        options={{
          origin: pickup,
          destination: drop,
          travelMode: google.maps.TravelMode.DRIVING,
        }}
        callback={callback}
      />

      {directions && <DirectionsRenderer directions={directions} />}
    </>
  );
}