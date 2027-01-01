/// <reference types="google.maps" />
import { useEffect, useRef, useState } from "react";
import { stewardshipSources } from "../stewardship-evidence";

// Country-level coordinates from Google Geocoding, 1 January 2027.
const jurisdictions = [
  { name: "Japan", lat: 36.204824, lng: 138.252924, rate: "55%", kind: "Top marginal inheritance-tax rate", detail: "Above ¥600 million of the statutory-share acquisition amount. Deductions and statutory allocation apply—not a flat estate charge.", source: stewardshipSources.japanTax },
  { name: "South Korea", lat: 35.907757, lng: 127.766922, rate: "50%", kind: "Top marginal inheritance-tax rate", detail: "Above KRW3 billion of taxable amounts, with a progressive deduction. Not an effective tax bill.", source: stewardshipSources.koreaTax },
  { name: "Taiwan", lat: 23.69781, lng: 120.960515, rate: "20%", kind: "Top estate-tax rate", detail: "Progressive 10%, 15% and 20% bands after exemptions and deductions.", source: stewardshipSources.taiwanTax },
  { name: "Singapore", lat: 1.352083, lng: 103.819836, rate: "Abolished", kind: "Estate duty", detail: "Removed for deaths on or after 15 February 2008. Foreign tax and other obligations may remain.", source: stewardshipSources.singaporeEstate },
  { name: "Hong Kong", lat: 22.3193039, lng: 114.1693611, rate: "Abolished", kind: "Estate duty", detail: "Abolished for deaths on or after 11 February 2006. A structure here does not remove obligations elsewhere.", source: stewardshipSources.hongKongEstate },
];

let mapsLoading: Promise<void> | undefined;
function loadMaps() {
  if (!mapsLoading) mapsLoading = new Promise<void>((resolve, reject) => {
    const key = import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY'];
    if (!key) { reject(new Error("Google Maps is not configured.")); return; }
    const callbacks = window as Window & { lexhyTaxMapReady?: () => void };
    callbacks.lexhyTaxMapReady = () => { delete callbacks.lexhyTaxMapReady; resolve(); };
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&loading=async&callback=lexhyTaxMapReady&language=en&region=SG&channel=${encodeURIComponent(import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID'] ?? '')}`;
    script.async = true;
    script.onerror = () => { delete callbacks.lexhyTaxMapReady; reject(new Error("Google Maps could not load.")); };
    document.head.appendChild(script);
  });
  return mapsLoading;
}

export function TaxMap() {
  const [selected, setSelected] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const [status, setStatus] = useState("Choose a jurisdiction below, or open the interactive map.");
  const host = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.Map | null>(null);
  const jurisdiction = jurisdictions[selected] ?? jurisdictions[0]!;

  useEffect(() => {
    if (!enabled) return;
    let disposed = false;
    const markers: google.maps.Marker[] = [];
    setStatus("Loading Google Maps…");
    void loadMaps().then(() => {
      if (disposed || !host.current) return;
      const instance = new google.maps.Map(host.current, {
        center: { lat: 21, lng: 120 }, zoom: 3, clickableIcons: false,
        mapTypeControl: false, streetViewControl: false, fullscreenControl: true,
        gestureHandling: "cooperative", zoomControl: true,
        styles: [{ featureType: "poi", stylers: [{ visibility: "off" }] }],
      });
      map.current = instance;
      const bounds = new google.maps.LatLngBounds();
      jurisdictions.forEach((item, index) => {
        const position = { lat: item.lat, lng: item.lng };
        bounds.extend(position);
        const marker = new google.maps.Marker({ map: instance, position, title: `${item.name}: ${item.rate} · ${item.kind}`, label: item.rate === "Abolished" ? "—" : item.rate });
        marker.addListener("click", () => setSelected(index));
        markers.push(marker);
      });
      instance.fitBounds(bounds, 24);
      setStatus("Select a marker. Use two fingers to move the map; pinch to zoom.");
    }).catch(() => { if (!disposed) setStatus("The map could not load. Jurisdiction comparisons remain available below."); });
    return () => {
      disposed = true;
      markers.forEach(marker => { google.maps.event.clearInstanceListeners(marker); marker.setMap(null); });
      map.current = null;
    };
  }, [enabled]);

  return <div className="tax-map-content" data-fit>
    <p className="voyage-kicker">APAC · Inheritance & estate tax</p>
    <h2>One region. Different rules.</h2>
    <div className="tax-map-frame">
      <div ref={host} className="tax-map-surface" aria-label="Interactive APAC tax jurisdiction map" />
      {!enabled && <button className="voyage-button tax-map-open" onClick={() => setEnabled(true)}>Open interactive tax map</button>}
    </div>
    <p className="tax-map-status">{status}</p>
    <div className="tax-map-choices" aria-label="Tax jurisdictions">
      {jurisdictions.map((item, index) => <button key={item.name} aria-pressed={selected === index} onClick={() => { setSelected(index); map.current?.panTo({ lat: item.lat, lng: item.lng }); }}>{item.name}</button>)}
    </div>
    <section className="tax-map-detail" aria-label="Selected jurisdiction tax benchmark">
      <h3>{jurisdiction.name} · {jurisdiction.rate}</h3>
      <strong>{jurisdiction.kind}</strong>
      <p>{jurisdiction.detail}</p>
      <a href={jurisdiction.source} target="_blank" rel="noopener noreferrer">Tax authority source ↗</a>
    </section>
    <p className="voyage-note">Published benchmarks · not your tax bill. Residence, assets and local rules matter. Independent advisers provide advice.</p>
  </div>;
}