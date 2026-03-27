import { useMap } from "react-leaflet";

function MapControls() {
  const map = useMap();

  const moveMap = (dx, dy) => {
    const center = map.getCenter();
    const zoom = map.getZoom();

    // Adjust movement speed (smaller = slower movement)
    const factor = 0.01 * (13 - zoom);

    map.setView(
      [center.lat + dy * factor, center.lng + dx * factor],
      zoom
    );
  };

  return (
    <div className="absolute bottom-4 right-4 z-[1000] bg-white shadow-lg rounded-xl p-2 flex flex-col items-center gap-1">
      
      <button onClick={() => moveMap(0, 1)}>⬆️</button>

      <div className="flex gap-1">
        <button onClick={() => moveMap(-1, 0)}>⬅️</button>
        <button onClick={() => moveMap(1, 0)}>➡️</button>
      </div>

      <button onClick={() => moveMap(0, -1)}>⬇️</button>
    </div>
  );
}

export default MapControls;