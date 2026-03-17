import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useLocationStore } from '../context/stores';

// Fix for default marker icon issue in Leaflet with React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface LocationMapProps {
  center?: [number, number];
  zoom?: number;
  markers?: Array<{
    position: [number, number];
    popupContent: string;
  }>;
  showRadius?: boolean;
  radiusKm?: number;
  onLocationSelect?: (coords: [number, number]) => void;
  height?: string;
}

const LocationMap: React.FC<LocationMapProps> = ({
  center,
  zoom = 13,
  markers = [],
  showRadius = false,
  radiusKm = 10,
  onLocationSelect,
  height = '400px',
}) => {
  const { coordinates, radius } = useLocationStore();
  const mapCenter = center || coordinates || [51.505, -0.09]; // Default to London if no location
  
  const [selectedLocation, setSelectedLocation] = useState<[number, number] | null>(null);

  const handleMapClick = (e: L.LeafletMouseEvent) => {
    if (onLocationSelect) {
      const coords: [number, number] = [e.latlng.lng, e.latlng.lat];
      setSelectedLocation(coords);
      onLocationSelect(coords);
    }
  };

  return (
    <div style={{ height }} className="rounded-xl overflow-hidden shadow-md">
      <MapContainer
        center={[mapCenter[1], mapCenter[0]]}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        onClick={handleMapClick}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Show user's location marker */}
        {coordinates && (
          <>
            <Marker position={[coordinates[1], coordinates[0]]}>
              <Popup>Your Location</Popup>
            </Marker>

            {/* Show radius circle */}
            {showRadius && (
              <Circle
                center={[coordinates[1], coordinates[0]]}
                pathOptions={{ color: '#22c55e', fillColor: '#22c55e', fillOpacity: 0.1 }}
                radius={(radius || radiusKm) * 1000}
              />
            )}
          </>
        )}

        {/* Show selected location */}
        {selectedLocation && (
          <Marker position={[selectedLocation[1], selectedLocation[0]]}>
            <Popup>Selected Location</Popup>
          </Marker>
        )}

        {/* Show additional markers */}
        {markers.map((marker, index) => (
          <Marker key={index} position={[marker.position[1], marker.position[0]]}>
            <Popup>{marker.popupContent}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default LocationMap;
