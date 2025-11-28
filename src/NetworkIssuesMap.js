import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { LatLngBounds } from 'leaflet';

const cityCoordinates = {
  "Mumbai": [19.0760, 72.8777],
  "Delhi": [28.6139, 77.2090],
  "Kolkata": [22.5726, 88.3639],
  "Chennai": [13.0827, 80.2707],
  "Bangalore": [12.9716, 77.5946],
};

const NetworkIssuesMap = ({ data }) => {
  const cityData = data.reduce((acc, customer) => {
    if (customer.network_issues && customer.city) {
      acc[customer.city] = acc[customer.city] ? acc[customer.city] + 1 : 1;
    }
    return acc;
  }, {});

  const bounds = new LatLngBounds([8.4, 68.1], [37.5, 97.5]); // India map bounds

  return (
    <MapContainer bounds={bounds} style={{ height: "400px", width: "100%" }} zoom={6}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {Object.keys(cityData).map((city, index) => (
        <Marker position={cityCoordinates[city]} key={index}>
          <Popup>{city}: {cityData[city]} Network Issues</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default NetworkIssuesMap;
