import { useNavigate } from "react-router-dom";
import { Map, Overlay } from "pigeon-maps";
import { useEffect, useState, useMemo } from "react";
import { usePlaces } from "../contexts/PlacesContext";
import { useGeolocation } from "../hooks/useGeolocation";
import { useUrlPosition } from "../hooks/useUrlPosition";
import Button from "./Button";

function GlobeMap() {
  const { places } = usePlaces();
  const [mapPosition, setMapPosition] = useState([40, 0]);
  const [zoom, setZoom] = useState(6);
  const {
    isLoading: isLoadingPosition,
    position: geolocationPosition,
    getPosition,
  } = useGeolocation();
  const [mapLat, mapLng] = useUrlPosition();
  const navigate = useNavigate();

  useEffect(
    function () {
      if (mapLat && mapLng) {
        setMapPosition([Number(mapLat), Number(mapLng)]);
        setZoom(8);
      }
    },
    [mapLat, mapLng]
  );

  useEffect(
    function () {
      if (geolocationPosition) {
        setMapPosition([geolocationPosition.lat, geolocationPosition.lng]);
        setZoom(8);
      }
    },
    [geolocationPosition]
  );

  function handleMapClick({ latLng }) {
    navigate(`form?lat=${latLng[0]}&lng=${latLng[1]}`);
  }

  const markerLayer = useMemo(() => {
    return places.map((place) => (
      <Overlay
        anchor={[place.position.lat, place.position.lng]}
        key={place.id}
        offset={[20, 40]}
      >
        <div style={{ 
          background: 'var(--glass-bg)', 
          backdropFilter: 'var(--glass-blur)',
          padding: '6px 12px', 
          borderRadius: '12px', 
          boxShadow: '0 6px 16px var(--color-shadow)', 
          border: '1px solid var(--glass-border)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--color-text-primary)',
          fontWeight: 600,
          whiteSpace: 'nowrap'
        }}>
          <span style={{ fontSize: '1.2rem' }}>{place.emoji}</span> 
          <span>{place.cityName}</span>
        </div>
      </Overlay>
    ));
  }, [places]);

  return (
    <div className="app-map-container">
      {!geolocationPosition && (
        <Button type="position" onClick={getPosition}>
          {isLoadingPosition ? "Loading..." : "Use your position"}
        </Button>
      )}

      <Map 
        center={mapPosition} 
        zoom={zoom} 
        dpr={window.devicePixelRatio >= 2 ? 2 : 1}
        onBoundsChanged={({ center, zoom }) => { 
          setMapPosition(center); 
          setZoom(zoom); 
        }}
        onClick={handleMapClick}
        touchEvents={true}
        mouseEvents={true}
        zoomSnap={true}
      >
        {markerLayer}
      </Map>
    </div>
  );
}

export default GlobeMap;
