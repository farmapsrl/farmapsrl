import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Segnaposto nel verde FarmaP scuro; quello della sede selezionata è più grande.
const segnaposto = (attivo) => L.divIcon({
  className: "",
  html: `<svg xmlns="http://www.w3.org/2000/svg" width="${attivo ? 36 : 28}" height="${attivo ? 49 : 38}" viewBox="0 0 28 38" aria-hidden="true">
    <path d="M14 0C6.27 0 0 6.27 0 14c0 9.625 14 24 14 24S28 23.625 28 14C28 6.27 21.73 0 14 0z" fill="#2F5A0E"/>
    <circle cx="14" cy="14" r="5.5" fill="#fff"/>
  </svg>`,
  iconSize: attivo ? [36, 49] : [28, 38],
  iconAnchor: attivo ? [18, 49] : [14, 38],
  popupAnchor: [0, attivo ? -46 : -36],
});
const ICONA = segnaposto(false);
const ICONA_ATTIVA = segnaposto(true);

function Inquadra({ farmacie }) {
  const map = useMap();
  useEffect(() => {
    if (farmacie.length === 0) return;
    map.fitBounds(L.latLngBounds(farmacie.map((f) => [f.lat, f.lng])), { padding: [40, 40], maxZoom: 14 });
  }, [map, farmacie]);
  return null;
}

// Quando dall'elenco si chiede di mostrare una sede, la mappa la centra e apre il fumetto.
function Centra({ richiesta, marker }) {
  const map = useMap();
  useEffect(() => {
    if (!richiesta) return;
    const m = marker.current[richiesta.slug];
    if (!m) return;
    map.setView(m.getLatLng(), Math.max(map.getZoom(), 14));
    m.openPopup();
  }, [map, richiesta, marker]);
  return null;
}

export default function Map({ farmacie, attiva, richiesta, onSeleziona, style }) {
  const marker = useRef({});
  return (
    <MapContainer center={[45.18, 9.45]} zoom={9} style={{ height: "100%", width: "100%", ...style }} scrollWheelZoom={false}>
      <Inquadra farmacie={farmacie} />
      <Centra richiesta={richiesta} marker={marker} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        maxZoom={19}
      />
      {farmacie.map((f) => (
        <Marker
          key={f.slug}
          position={[f.lat, f.lng]}
          icon={attiva === f.slug ? ICONA_ATTIVA : ICONA}
          zIndexOffset={attiva === f.slug ? 1000 : 0}
          ref={(m) => { if (m) marker.current[f.slug] = m; }}
          eventHandlers={{ click: () => onSeleziona?.(f.slug) }}
        >
          <Popup>
            <div style={{ fontFamily: "var(--font-sito)", minWidth: 160 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{f.nome}</div>
              <div style={{ fontSize: 12, color: "#565C55", marginBottom: 10 }}>{f.citta}</div>
              <a href={"/" + f.slug} style={{ fontSize: 12, color: "#fff", fontWeight: 500, textDecoration: "none", background: "#2F5A0E", padding: "5px 12px", borderRadius: 999, display: "inline-block" }}>
                Servizi e orari →
              </a>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
