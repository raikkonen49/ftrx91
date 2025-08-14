import React from "react";
import { LatLng } from "leaflet";

interface PolygonCoords {
  id: number;
  coords: LatLng[];
}

interface ModalProps {
  coords: PolygonCoords[];
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ coords, onClose }) => {
  return (
    <div style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: "rgba(0,0,0,0.6)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000
    }}>
      <div style={{
        background: "#fff",
        padding: "25px",
        borderRadius: "12px",
        width: "400px",
        maxHeight: "80vh",
        overflowY: "auto",
        boxShadow: "0 5px 20px rgba(0,0,0,0.3)"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "15px" }}>Координаты выделенных областей</h2>
        {coords.map((polygon) => (
          <div key={polygon.id} style={{ marginBottom: "10px" }}>
            <strong>Область {polygon.id}:</strong>
            <ul>
              {polygon.coords.map((point, i) => (
                <li key={i}>Lat: {point.lat.toFixed(5)}, Lng: {point.lng.toFixed(5)}</li>
              ))}
            </ul>
          </div>
        ))}
        <button
          onClick={onClose}
          style={{
            marginTop: "15px",
            width: "100%",
            padding: "10px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#007bff",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Закрыть
        </button>
      </div>
    </div>
  );
};

export default Modal;
