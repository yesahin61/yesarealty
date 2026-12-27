"use client";

import { useEffect } from "react";
import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";

export type NearbyPlace = {
  id: string;
  name: string;
  category: string;
  lat: number;
  lon: number;
  distanceM: number;
};

type Props = {
  center: [number, number];
  selected: [number, number] | null;
  places: NearbyPlace[];
  onSelect: (lat: number, lon: number) => void;
};

function MapClickHandler({ onSelect }: { onSelect: Props["onSelect"] }) {
  useMapEvents({
    click(event) {
      onSelect(event.latlng.lat, event.latlng.lng);
    },
  });
  return null;
}

function MapCenterUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, Math.max(map.getZoom(), 13), { animate: true });
  }, [map, center]);
  return null;
}

function placeColor(category: string) {
  switch (category) {
    case "Sağlık": return "#a45c4d";
    case "Eğitim": return "#47739a";
    case "Alışveriş": return "#9a8150";
    case "Ulaşım": return "#6c718b";
    default: return "#64806a";
  }
}

function distanceText(distanceM: number) {
  return distanceM < 1000 ? `${Math.round(distanceM)} m` : `${(distanceM / 1000).toFixed(1)} km`;
}

export default function MapCanvas({ center, selected, places, onSelect }: Props) {
  return (
    <MapContainer
      center={center}
      zoom={13}
      minZoom={5}
      maxZoom={19}
      scrollWheelZoom
      className="yesa-map-canvas"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapClickHandler onSelect={onSelect} />
      <MapCenterUpdater center={center} />
      {selected && (
        <CircleMarker
          center={selected}
          radius={10}
          pathOptions={{ color: "#173f35", weight: 3, fillColor: "#d6bd87", fillOpacity: 1 }}
        >
          <Popup>Seçtiğiniz mülk konumu</Popup>
        </CircleMarker>
      )}
      {places.map((place) => (
        <CircleMarker
          key={place.id}
          center={[place.lat, place.lon]}
          radius={7}
          pathOptions={{ color: "#fffefa", weight: 2, fillColor: placeColor(place.category), fillOpacity: 0.95 }}
        >
          <Popup>
            <strong>{place.name}</strong>
            <br />
            {place.category}
            <br />
            Yaklaşık {distanceText(place.distanceM)} · kuş uçuşu
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
