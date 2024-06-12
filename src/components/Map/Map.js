"use client";

import React, { useEffect } from "react";
import { Loader } from "@googlemaps/js-api-loader";

export default function GoogleMaps() {
  const mapRef = React.useRef(null); // Reference for the map

  useEffect(() => {
    const initializeMap = async () => {
      const loader = new Loader({
        apiKey: process.env.NEXT_PUBLIC_MAPS_API_KEY,
        version: "weekly", // Use "weekly" instead of "quartely"
      });

      await loader.load(); // Load the Google Maps library

      const location1 = { lat: 30.50865911378381, lng: 77.08571016397168 };
      const location2 = { lat: 27.27609903767777, lng: 80.7335857496856 };

      const options = {
        center: location1,
        zoom: 5,
        mapId: "NEXT_MAPS_TUTS",
      };

      const map = new google.maps.Map(mapRef.current, options); // Access Map from google.maps

      // Add Marker 1
      new google.maps.Marker({
        map: map,
        position: location1,
        title: "Marker 1",
      });

      // Add Marker 2
      new google.maps.Marker({
        map: map,
        position: location2,
        title: "Marker 2",
      });
    };

    initializeMap();
  }, []);

  return <div className="h-[600px]" ref={mapRef} />;
}
