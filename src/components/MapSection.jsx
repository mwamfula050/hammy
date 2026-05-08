import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix marker icon issue (VERY IMPORTANT)
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function MapSection() {
  return (
    <div className="mt-20 max-w-6xl mx-auto">

      <h2 className="text-3xl font-bold text-center mb-6">
        Our Branch Locations
      </h2>

      <MapContainer
        center={[-6.8, 39.28]} // Tanzania center
        zoom={6}
        scrollWheelZoom={true}
        className="h-96 w-full rounded-2xl border border-white/20"
      >
        {/* Map Tiles */}
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Tanga Marker */}
        <Marker position={[-5.07, 39.1]}>
          <Popup>
            <strong>Tanga Branch</strong><br />
            Main hub for road distribution.
          </Popup>
        </Marker>

        {/* Zanzibar Marker */}
        <Marker position={[-6.16, 39.19]}>
          <Popup>
            <strong>Zanzibar Branch</strong><br />
            Marine transport operations.
          </Popup>
        </Marker>

      </MapContainer>
    </div>
  );
}

export default MapSection;