import { MapContainer, Marker, TileLayer, useMapEvents } from "react-leaflet";

function Picker({ value, onPick }: { value: { lat: number; lng: number }; onPick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng.lat, e.latlng.lng);
    }
  });

  return <Marker position={[value.lat, value.lng]} />;
}

export default function MapPicker({
  latitude,
  longitude,
  onChange
}: {
  latitude: number;
  longitude: number;
  onChange: (lat: number, lng: number) => void;
}) {
  return (
    <div className="h-64 overflow-hidden rounded-xl border border-stone">
      <MapContainer center={[latitude, longitude]} zoom={13} scrollWheelZoom className="h-full w-full">
        <TileLayer attribution='&copy; OpenStreetMap contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Picker value={{ lat: latitude, lng: longitude }} onPick={onChange} />
      </MapContainer>
    </div>
  );
}
