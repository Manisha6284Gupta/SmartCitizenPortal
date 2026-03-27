import React, { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import MapControls from "./MapControls"



function FixMapSize({ trigger }) {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 500); // ⬅️ increase delay

    return () => clearTimeout(timer);
  }, [trigger, map]);

  return null;
}

// FIX 2: Fit bounds properly
function FitBounds({ complaints }) {
  const map = useMap();

  useEffect(() => {
    if (complaints.length > 0) {
      const bounds = complaints.map((c) => [
        c.latitude,
        c.longitude,
      ]);

      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [complaints, map]);

  return null;
}


function DashboardMap({ complaints = [] }) {

  

const ludhianaComplaints = complaints.map((c) => {
    if (!c.location) return null;
    const [lat, lng] = c.location.split(",").map(Number);
    return {
        ...c,
        latitude:lat,
        longitude:lng,
    };

}).filter(
    (c) => c && !isNaN(c.latitude) && 
    !isNaN(c.longitude) && 
    c.latitude >= 30.80 &&
    c.latitude <= 31.00 &&
    c.longitude >= 75.75 &&
    c.longitude <= 75.95
);
console.log("Filtered Complains",ludhianaComplaints)

  return (
     <div className="h-full w-full">
        
    <MapContainer
      key={ludhianaComplaints.length}  
      center={[30.9010, 75.8573]}
      zoom={12}
    //   className="h-full w-full"
    style={{height:"100%", width:"100%"}}
    //   maxBounds={[
    //     [30.80, 75.75],
    //     [31.00, 75.95],
    //   ]}
    //   maxBoundsViscosity={1.0}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/*  MOST IMPORTANT FIX */}
      <FixMapSize trigger={ludhianaComplaints.length} />

      {/* Auto zoom */}
      <FitBounds complaints={ludhianaComplaints} />
      <MapControls/>
      {/* Markers */}
      {ludhianaComplaints.map((c, index) => (
        <Marker key={c._id || index} position={[c.latitude, c.longitude]}>
          <Popup>
            <strong>{c.title || "Complaint"}</strong>
            <br />
            Status: {c.status}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
     </div>
  );
}

export default DashboardMap;