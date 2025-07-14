import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export const LeafletMap = () => (
  <MapContainer center={[23.8151, 90.4277]} zoom={15} scrollWheelZoom={false} className="h-96 w-full rounded-xl  z-0  shadow-lg">
    <TileLayer
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />
    <Marker position={[23.8151, 90.4277]}>
      <Popup>
        Skyline Residency <br /> Bashundhara R/A, Dhaka
      </Popup>
    </Marker>
  </MapContainer>
);
