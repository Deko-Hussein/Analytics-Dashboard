import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Custom blue marker icon
const blueIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/252/252025.png",
  iconSize: [35, 45],
  iconAnchor: [17, 45],
  popupAnchor: [1, -34],
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  shadowSize: [41, 41],
});

// Fix default icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const trafficData = [
  { id: 1, city: "Mogadishu", lat: 2.0469, lng: 45.3182, visitors: 1200 },
  { id: 2, city: "Hargeisa", lat: 9.5600, lng: 44.0620, visitors: 800 },
  { id: 3, city: "Garowe", lat: 8.4059, lng: 48.4803, visitors: 450 },
];

// Map bounds to limit panning outside Somalia area
const bounds = [
  [1.0, 41.0], 
  [12.0, 51.0], 
];

function TrafficMap() {
  return (
    <div className="w-full mt-20 h-[60vh]  sm:h-[500px] md:h-[600px] rounded-lg overflow-hidden shadow-lg">
      <MapContainer
        center={[4.5, 46.5]}
        zoom={6}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
        maxBounds={bounds}
        maxBoundsViscosity={1.0}
      >
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {trafficData.map(({ id, city, lat, lng, visitors }) => (
          <Marker key={id} position={[lat, lng]} icon={blueIcon}>
            <Popup>
              <div>
                <strong>{city}</strong>
                <br />
                Visitors: {visitors}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default TrafficMap;
