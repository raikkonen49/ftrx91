import React, { useState, useRef } from "react";
import { MapContainer, TileLayer, FeatureGroup } from "react-leaflet";
import { EditControl } from "react-leaflet-draw";
import L, { LatLng } from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-draw/dist/leaflet.draw.css";
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";

import Modal from "./Modal";
import "./style.css";

interface PolygonCoords {
  id: number;
  coords: LatLng[];
}

const App: React.FC = () => {
  const [polygons, setPolygons] = useState<PolygonCoords[]>([]);
  const [isModalOpen, setModalOpen] = useState(false);

  const featureGroupRef = useRef<L.FeatureGroup<any> | null>(null);
  const polygonIdRef = useRef(0);

const handleCreated = (e: L.LeafletEvent) => {
  const layer = (e as any).layer as L.Polygon;
  if (layer.getLatLngs) {
    // Получаем массив массивов точек
    const latLngs = layer.getLatLngs() as L.LatLng[][]; 
    const coords: L.LatLng[] = latLngs[0];
    polygonIdRef.current += 1;
    setPolygons((prev) => [...prev, { id: polygonIdRef.current, coords }]);
    setModalOpen(true);
  }
};

  const handleDeleted = () => {
    if (!featureGroupRef.current) return;
    const layers = featureGroupRef.current.getLayers();
    const remainingPolygons: PolygonCoords[] = layers.map((layer: any, i) => ({
      id: i + 1,
      coords: layer.getLatLngs()[0]
    }));
    setPolygons(remainingPolygons);
    setModalOpen(false);
  };

  return (
    <div className="map-container">
      <MapContainer center={[51.505, -0.09]} zoom={13} className="map-container">
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FeatureGroup ref={featureGroupRef}>
          <EditControl
            position="topright"
            draw={{
              rectangle: true,
              polygon: true,
              circle: false,
              marker: false,
              polyline: false,
              circlemarker: false
            }}
            edit={{ edit: true, remove: true }}
            onCreated={handleCreated}
            onDeleted={handleDeleted}
          />
        </FeatureGroup>
      </MapContainer>

      {isModalOpen && (
        <Modal coords={polygons} onClose={() => setModalOpen(false)} />
      )}
    </div>
  );
};

export default App;
