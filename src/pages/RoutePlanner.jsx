// src/pages/RoutePlanner.jsx
import React, { useState } from "react";
import { useJsApiLoader } from "@react-google-maps/api";
import "./RoutePlanner.css";

export default function RoutePlanner() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ Use one consistent loader
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script", // keep ID same across all loaders
    googleMapsApiKey: "AIzaSyDfUEEMaESMpU4iRabck30vEaeYw0_X9Z4",
    libraries: ["places"],
  });

  // ✅ Reverse geocode helper
  const geocodeLatLng = (lat, lng) =>
    new Promise((resolve) => {
      const geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ location: { lat, lng } }, (results, status) => {
        if (status === "OK" && results.length > 0) {
          const city =
            results[0].address_components.find((c) =>
              c.types.includes("locality")
            )?.long_name || results[0].formatted_address;
          resolve(city);
        } else {
          resolve(null);
        }
      });
    });

  // ✅ Handle Route
  const handleRoute = (e) => {
    e.preventDefault();
    setError("");
    setCities([]);

    if (!isLoaded) {
      setError("Google Maps not ready yet.");
      return;
    }

    setLoading(true);
    const directionsService = new window.google.maps.DirectionsService();

    directionsService.route(
      {
        origin: start,
        destination: end,
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      async (result, status) => {
        if (status !== "OK" || !result) {
          setError(`Could not fetch route. Status: ${status}`);
          setLoading(false);
          return;
        }

        const steps = result.routes[0].legs[0].steps;
        const SAMPLE_EVERY_N = Math.max(1, Math.floor(steps.length / 8));
        const sampledPoints = steps
          .filter((_, i) => i % SAMPLE_EVERY_N === 0)
          .map((s) => ({
            lat: s.end_location.lat(),
            lng: s.end_location.lng(),
          }));

        const geoResults = await Promise.all(
          sampledPoints.map((p) => geocodeLatLng(p.lat, p.lng))
        );

        const unique = [...new Set(geoResults.filter(Boolean))];
        setCities(unique);
        setLoading(false);
      }
    );
  };

  return (
    <div className="route-container">
      <h2>🚗 Route Planner — Cities Along the Path</h2>
      <form onSubmit={handleRoute} className="route-form">
        <input
          type="text"
          placeholder="Starting city"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Destination city"
          value={end}
          onChange={(e) => setEnd(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Finding…" : "Show Cities"}
        </button>
      </form>

      {error && <div className="rp-error">{error}</div>}

      {!loading && cities.length > 0 && (
        <div className="rp-results">
          <h3>Cities along the route:</h3>
          <ol>
            {cities.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
